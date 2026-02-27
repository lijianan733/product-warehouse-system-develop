/**
 * @Description: 为grid添加一个显示已选记录的入口，在列头位置,
 * 注意，对应的store必须有idProperty
 * @author nan
 * @date 2024/5/10
 */
Ext.define('Ext.ux.pluging.ShowSelectedRecord', {
    extend: 'Ext.AbstractPlugin',
    alias: 'plugin.show_selected_record',
    insetIndex: 0,//插入位置
    winConfig: null,
    columnConfig: null,
    filterColumnFun: null,//[]一个返回colum的自定义过滤方法
    selectedRecords: null,
    init: function (grid) {
        var me = this;
        me.callParent(arguments);
        me.grid = grid;
        me.grid.on('beforeRender', function () {
            me.addNewColumn();
        });
        me.grid.on('afterrender', function () {
            me.grid.on('selectionchange', me.updateTip.bind(me));
        });
        //如果没有selectedRecords则添加对应跨页选中功能
        me.addCrossPageSelect();
    },
    /**
     * 跨页选中功能
     */
    addCrossPageSelect: function () {
        var me = this;
        if (Ext.isEmpty(me.grid.selectedRecords)) {
            me.grid.selectedRecords = new Ext.util.MixedCollection();
            me.grid.on('select', function (selectModel, record) {
                this.selectedRecords.add(record.getId(), record);
            });
            me.grid.on('deselect', function (selectModel, record) {
                this.selectedRecords.removeAtKey(record.getId());
            });
            me.grid.on('viewready', function (uxgrid) {
                var store = uxgrid.store;
                var selectRecords = uxgrid.selectedRecords;
                var idProperty = store.proxy.reader.getIdProperty();
                var records = [];
                for (var i = 0; i < selectRecords.length; i++) {
                    var record = store.findRecord(idProperty, selectRecords.keys[i]);
                    if (record) {
                        records.push(record);
                    }
                }
                uxgrid.getSelectionModel().select(records, false, me.suppressSelectEvent);//不触发事件
            });
            me.grid.view.on('refresh', function (view) {
                var store = view.ownerCt.store;
                var selectRecords = view.ownerCt.selectedRecords;
                var idProperty = store.proxy.reader.getIdProperty();
                var records = [];
                for (var i = 0; i < selectRecords.length; i++) {
                    var record = store.findRecord(idProperty, selectRecords.keys[i]);
                    if (record) {
                        records.push(record);
                    }
                }
                view.ownerCt.getSelectionModel().select(records, false, me.suppressSelectEvent);//不触发事件
            });
        }
    },
    showSelectedRecord: function () {
        var me = this;
        var selectedRecord = [];
        if (me.grid.selectedRecords) {
            selectedRecord = me.grid.selectedRecords.items;
        } else {
            selectedRecord = me.grid.getSelectionModel().getSelection();
        }
        var columns = Ext.clone(me.grid._columns || me.grid.initialConfig.columns);
        if (selectedRecord.length > 0) {
            if (me.filterColumnFun) {
                columns = me.filterColumnFun(columns);
            }
            var modelName = me.grid.store.model.modelName;// store所用model
            var data = selectedRecord;
            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                modal: true,
                constrain: true,
                context: me,
                width: me.grid.getWidth(),
                height: me.grid.getHeight() * 0.8,
                layout: 'fit',
                title: i18n.getKey('已选记录: ') + JSCreateFont('red', true, selectedRecord.length, 18),
                items: [
                    {
                        xtype: 'grid',
                        itemId: 'grid',
                        selModel: new Ext.selection.CheckboxModel({
                            mode: 'SIMPLE'
                        }),
                        store: {
                            xtype: 'store',
                            model: modelName,
                            proxy: {
                                type: 'memory'
                            },
                            data: data,
                        },
                        columns: columns,
                        selectedRecordsText: function () {
                            const me = this,
                                win = me.ownerCt,
                                num = JSCreateFont('red', true, (this.getSelectionModel().getSelection().length));
                            win.setTitle(i18n.getKey('已选记录: ') + JSCreateFont('red', true, num, 28));
                        },
                        listeners: {
                            afterrender: function (comp) {
                                this.getSelectionModel().selectAll();
                            },
                            selectionchange: function () {
                                this.selectedRecordsText();
                            }
                        }
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            const win = btn.ownerCt.ownerCt,
                                winGrid = win.getComponent('grid'),
                                selectData = [],
                                getSelection = winGrid.getSelectionModel().getSelection();
                            //有selectedRecord的情况
                            me.grid.selectedRecords?.clear();
                            me.grid.getSelectionModel().deselectAll();
                            getSelection.forEach(item => {
                                selectData.push(item);
                                me.grid.selectedRecords?.add(item.getId(), item);
                            })
                            me.grid.getSelectionModel().select(selectData);
                            win.close();
                        }
                    }
                }
            }, me.winConfig));
            win.show();
        } else {
            Ext.Msg.alert('提示', '无选中记录!')
        }
    },
    buildColumn: function () {
        var me = this;
        var id = JSGetUUID();
        me.componentId = id;
        var displayField = Ext.create('Ext.Component', {
            id: id,
            itemId: id,
            width: 30,
            ownerCt: me.grid,
            autoEl: {
                tag: 'a',
                href: '#',
                'data-qtip': '已选数量：0'
            },
            style: {
                color: 'blue'
            },
            html: '已选',
        });
        var str = Ext.DomHelper.generateMarkup(displayField.getRenderTree(), []);
        str = str.join('');
        return Ext.Object.merge({
            text: str,
            width: 60,
            menuDisabled: true,
            listeners: {
                afterrender: function () {
                    //添加对select的监听，选择记录的数量分为有selectedRecord属性和没有该属性的处理
                    //添加触发事件处理
                    this.textEl.on('click', function () {
                        me.showSelectedRecord();
                    });
                }
            }
        }, me.columnConfig);
    },
    addNewColumn: function () {
        var me = this;
        var view = me.grid.getView();
        var headerCt = view.headerCt;
        var index = me.insetIndex;
        Ext.suspendLayouts();
        headerCt.add(index, me.buildColumn());
        Ext.resumeLayouts();
    },
    updateTip: function (selectMode, selectedRecord) {
        var me = this;
        let linkEl = Ext.get(me.componentId);//el
        if (linkEl) {
            let selectedRecords = selectedRecord;
            let num = JSCreateFont('red', true, selectedRecords.length);
            linkEl.dom.setAttribute('data-qtip', '已选数量: ' + num);
        }
    }
});