Ext.define('Ext.ux.grid.Panel', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.uxgrid',
    /* @cfg 记录跨页选中的记录 */
    selectedRecords: null,
    frame: false,
    isReadOnly: false,//是否禁用掉删除功能
    suppressSelectEvent: true,//分页后选择之前选择的行时，是否触发事件，是为挂起，false为不挂起
    viewConfig: {
        enableTextSelection: true
    },

    mixins: {
        configurable: 'Ext.ux.util.Configurable'
    },
    cfgModel: 'Ext.ux.configuation.ViewConfigModel'

    /* @cfg grid texts */,
    gridText: {
        deleteConfirm: 'Confirm to delete?',
        deleteSelectedComfirm: 'Confirm to delete selected?',
        comfirmCaption: 'Confirm',
        deleteSuccess: 'Delete Successfully',
        edit: 'Edit',
        destroy: 'destroy',
        deleteFailure: 'Delete Failure',
        prompt: 'prompt'
    }

    /* @cfg default configurations */,
    config: {
        header: false,
        showRowNum: true,
        editAction: true,
        deleteAction: true,
        editActionHandler: Ext.emptyFn,
        deleteActionHandler: null,
        //行默认属性
        columnDefaults: {
            tdCls: 'vertical-middle'
        },
        columns: [
            {}
        ],
        filter: {},
        pagingBar: true,
        multiSelect: true,
        editDisabled: Ext.emptyFn,
        deleteDisabled: Ext.emptyFn,
        editActionConfig: null,//自定义的编辑action配置
        deleteActionConfig: null
    },

    constructor: function (config) {
        var me = this;
        me.selModel = Ext.create("Ext.selection.CheckboxModel", {
            mode: "simple",
            allowDeselect: true,
        });
        initResource(me.gridText);
        me.initConfig(config);
        me._columns = config.columns;
        me.selectedRecords = new Ext.util.MixedCollection();
        config.columns = []; //在oadConfigData中重新生成columns
        me.callParent(arguments);
        me.on('select', function (selectModel, record) {
            this.selectedRecords.add(record.getId(), record);
        });

        me.on('deselect', function (selectModel, record) {
            this.selectedRecords.removeAtKey(record.getId());
        });
        //用于设置初始选中的记录
        me.on('viewready', function (uxgrid) {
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
        me.view.on('refresh', function (view) {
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

        me.getStore().on('beforeload', function (store) {
            var p = store.getProxy();
            p.filter = this.filter;
        }, {
            filter: me.filter
        })

        if (me.remoteCfg && (me.cfgStore || me.cfgProxy || me.cfgData)) {
            me.loadConfig();
        } else {
            var data = [];
            Ext.Array.forEach(me._columns, function (c) {
                //add defaults attribute
                if (Ext.isObject(me.config.columnDefaults) && !Ext.Object.isEmpty(me.config.columnDefaults)) {
                    c = Ext.apply(Ext.clone(me.config.columnDefaults), c);
                }

                data.push({
                    data: {
                        configuration: c
                    }
                });
            });


            me.loadConfigData(data);
        }
    },

    initComponent: function () {

        var me = this;
        if (me.pagingBar) {
            me.dockedItems = me.dockedItems || [];
            var defaultPaging = {
                xtype: 'pagingtoolbar',
                store: me.getStore(), // same store GridPanel is using
                dock: 'bottom',
                displayInfo: true,
                height: 40,
                inputItemWidth: 45,
                width: 500
            };
            var customPaging = {
                xtype: 'pagingtoolbar',
                store: me.getStore(), // same store GridPanel is using
                dock: 'bottom',
                displayInfo: true,
                height: 40,
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('pageSize'),
                        labelWidth: 60,
                        width: 130,
                        editable: false,
                        queryMode: 'local',
                        value: me.getStore().pageSize,
                        valueField: 'value',
                        displayField: 'value',
                        listeners: {
                            change: function (comp, newValue) {
                                var store = me.getStore();
                                var paging = comp.ownerCt;
                                //store.setPage
                                var pageSize = comp.getValue();
                                store.pageSize = pageSize;
                                //paging.doRefresh();
                                store.reload({
                                    params: {start: 0, limit: pageSize},
                                    callback: paging.doRefresh()
                                });
                            }
                        },
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                {name: 'value', type: 'int'}
                            ],
                            data: Ext.isEmpty(me.customPaging) ? [
                                {value: 20},
                                {value: 50},
                                {value: 75}
                            ] : me.customPaging
                        })
                    }
                ],
                inputItemWidth: 45,
                width: 500
            };
            if (!Ext.isEmpty(me.customPaging)) {
                me.dockedItems.push(customPaging);
            } else {
                me.dockedItems.push(defaultPaging);
            }
        }
        me.callParent(arguments);
        //在表格的view渲染完成后进行组件的权限检查
        me.toolbar = me.down('uxstandardtoolbar');

    },
    loadConfigData: function (records) {
        var me = this,
            columns = [],
            headerCt = me.headerCt;
        if (me.config.showRowNum) {
            columns.push({
                xtype: 'rownumberer',
                autoSizeColumn: false,
                itemId: 'rownumberer',
                width: 45,
                resizable: true,
                menuDisabled: true,
                tdCls: 'vertical-middle',
            });
        }

        if (me.config.deleteAction || me.config.editAction) {
            var action = {
                    xtype: 'actioncolumn',
                    /*itemId: 'actioncolumn',*/// 渲染时会引发错位
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    tdCls: 'vertical-middle',
                    items: []
                },
                width = 0;
            //gridcloumn上的编辑
            if (me.config.editAction) {
                width += 30;
                if (me.isReadOnly == true) {
                    if (Ext.isEmpty(me.editActionConfig)) {
                        me.editActionConfig = {};
                    }
                    me.editActionConfig.iconCls = 'icon_query';
                    me.editActionConfig.tooltip = i18n.getKey('check');
                }
                action.items.push(Ext.Object.merge({
                    iconCls: 'icon_edit icon_margin',
                    itemId: 'actionedit',
                    tooltip: me.gridText.edit,
                    handler: me.config.editActionHandler,
                    isDisabled: me.config.editDisabled
                }, me.editActionConfig));
            }
            //gridcolumn上的删除
            if (me.config.deleteAction && me.isReadOnly != true) {
                width += 30;
                action.items.push(Ext.Object.merge({
                    iconCls: 'icon_remove icon_margin',
                    itemId: 'actiondelete',
                    tooltip: me.gridText.destroy,
                    isDisabled: me.config.deleteDisabled,
                    handler: me.config.deleteActionHandler || function (view, rowIndex, colIndex) {
                        Ext.MessageBox.confirm(me.gridText.comfirmCaption, me.gridText.deleteConfirm, function (btn) {
                            var selected = me.getSelectionModel().getSelection();
                            if (btn == 'yes') {
                                view.loadMask.show();
                                var store = view.getStore();
                                store.removeAt(rowIndex);
                                store.sync({
                                    callback: function (o, m) {
                                        view.loadMask.hide();
                                        if (o.proxy.reader.rawData['success'] === true) {
                                            Ext.ux.util.prompt(me.gridText.deleteSuccess, me.gridText.prompt);
                                            me.store.load();
                                        } else {
                                            Ext.ux.util.prompt(o.proxy.reader.rawData.data.message);
                                            store.reload({
                                                callback: function () {
                                                    me.getSelectionModel().select(selected);
                                                }
                                            });

                                        }
                                    }
                                });
                            }
                        });
                    }
                }, me.deleteActionConfig));
            }

            // 添加按钮
            if (me.config.addActionItem) {
                me.config.addActionItem.forEach(item=>{
                    width += 30;
                    action.items.push(item);
                })
            }

            action.width = width;
            columns.push(action);

        }
        Ext.each(records, function (item) {
            columns.push(Ext.merge(me.getColumn(item.data), {
                menuDisabled: true
            }));
        }, this);
        me.reconfigure(null, columns);
    },
    showConfigError: function (msg) {
        var item = Ext.ComponentManager.create({
            html: '<span>' + this.configErrorText + ':<br/>' + msg + '</span>',
            dock: 'top'
        }, 'container');
        this.addDocked(item);
    }

    /* @protected */,
    getColumn: function (obj) {
        var cfg;
        try {
            if (Ext.isObject(obj['configuration']))
                cfg = obj['configuration'];
            else {
                eval('cfg = {' + obj['configuration'] + '}');
                cfg.text = obj['headerText'];
                cfg.dataIndex = obj['dataField'];
                cfg.xtype = obj['xtype'];
                cfg.itemId = obj['itemId'];
                cfg.hidden = !obj['visible'];
            }
        } catch (e) {
            //<debug>
            Ext.Error.raise("Error in Ext.ux.grid.Panel's getColumn");
            //</debug>
        }
        return cfg;
    },

    destorySelected: function () {
        var me = this,
            view = me.getView();
        Ext.MessageBox.confirm(me.gridText.comfirmCaption, me.gridText.deleteSelectedComfirm, function (btn) {
            if (btn == 'yes') {
                var selected = me.getSelectionModel().getSelection();
                var keys = Ext.Array.slice(me.getSelectionModel().selected.keys);
                if (!Ext.isEmpty(keys))
                    view.loadMask.show();
                var store = me.getStore();
                Ext.each(keys, function (key) {
                    var record = store.getById(key) || store.getById(parseInt(key)) || store.getById(key + '');//处理现在id有些是字符串，有些是int
                    store.remove(record);
                }, this);
                store.sync({
                    callback: function (o, m) {
                        view.loadMask.hide();
                        if (o.proxy.reader.rawData.success) {
                            var msg = Ext.ux.util.getMsg(o);
                            //if (msg) Ext.ux.util.prompt(msg);
                            Ext.ux.util.prompt('删除成功！');
                        } else {
                            Ext.ux.util.prompt(o.proxy.reader.rawData.data.message);
                            store.reload({
                                callback: function () {
                                    me.getSelectionModel().select(selected);
                                }
                            });
                        }
                    }
                });

            }
        });
    }
});
