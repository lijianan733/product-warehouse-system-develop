/**
 * Created by nan on 2020/2/28.
 * 该组件是继承于GridFieldExtendContainer
 */
Ext.define('Ext.ux.form.GridFieldWithCRUDV2', {
    extend: 'Ext.ux.form.field.GridFieldExtendContainer',
    alias: 'widget.gridfieldwithcrudv2',
    record: null,
    readOnly: false,//默认不是只读
    actionRemoveHidden: false,
    actionCopyHidden: true,//是否隐藏复制功能
    actionEditHidden: false,
    actionHidden: false,
    isFormField: true,//该标识为true的组件会被getFields方法收集到
    isEmptyHiddenGrid: false,
    identityField: null,//标识记录的唯一性字段，即校验只有存在一条该值数据
    gridConfig: {
        autoScroll: true,
        deleteActionDisabled: null,//function
        copyActionDisabled: null,//function
        editActionDisabled: null,//function
        addHandler: null,//添加按钮的操作
        editHandler: null,//编辑按钮的操作
        deleteHandler: null,//删除的具体操作
        copyHandler: null,//复制的具体操作
        beforeOpenEditWindowHandler: null,
    },
    winConfig: {
        winTitle: null,
        setValueHandler: null,//新建和修改的具体操作
        formConfig: {
            saveHandler: null,
            items: null
        }
    },
    valueSource: 'storeData',//现在默认是直接取当前页的数据,但数据其实都存在了proxy.data中,storeProxy用于取proxy.data中数据
    //重写了删除和设置值配置时，注意要操作proxy.data
    /**
     * 暂时不做逻辑处理
     * @returns {boolean}
     */
    isDirty: function () {
        return false;
    },
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param readOnly
     */
    setReadOnly: function (readOnly) {
        var me = this;
        var toolbar = me._grid.getDockedItems('toolbar[dock="top"]')[0];
        var actionColumn = me._grid.headerCt.getGridColumns()[0];
        if (readOnly) {
            actionColumn.hide();
            toolbar.hide();
        } else {
            actionColumn.show();
            toolbar.show();
        }
    },
    initComponent: function () {
        var me = this,
            columnsAction = []
        me.createWin = function (winConfig) {
            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                modal: true,
                createOrEdit: 'create',
                constrain: true,
                gridField: null,//外围的gridField,
                outGrid: null,//gridField的gird
                setValueHandler: null,//编辑时设置值的具体操作
                saveHandler: null,//添加数据时的操作
                formItems: null,
                record: null,
                layout: 'fit',
                resetHandler: null,
                winTitle: null,//自定义的title
                readOnly: false,
                formConfig: null,
                listeners: {
                    afterrender: function () {
                        var me = this;
                        me.setValueHandler = me.setValueHandler || function (data) {
                            var win = this;
                            var form = win.getComponent('form');
                            console.log(data);
                            form.setValue(data);
                        };
                        me.title = me.winTitle || ((me.readOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey(me.gridField.fieldLabel));
                        me.suspendLayouts();
                        me.setTitle(me.title);
                        me.add([
                            Ext.Object.merge({
                                xtype: 'errorstrickform',
                                itemId: 'form',
                                isValidForItems: true,
                                maxHeight: 700,
                                defaults: {
                                    margin: '10 25 5 25',
                                    width: 350,
                                    allowBlank: false,
                                    readOnly: me.readOnly,
                                },
                                overflowX: 'hidden',
                                overflowY: 'auto',
                                items: me.formItems,
                                bbar: [
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_reset',
                                        hidden: me.formConfig.resetHandler ? false : true,
                                        text: i18n.getKey('reset'),
                                        handler: me.formConfig.resetHandler || function (btn) {
                                            var form = btn.ownerCt.ownerCt;
                                            var win = form.ownerCt;
                                            form.el.mask('loading..');
                                            setTimeout(function () {
                                                form.items.items.forEach(function (item) {
                                                    item.reset();
                                                })
                                                form.el.unmask('loading..');
                                            }, 100)
                                        }
                                    },
                                    '->',
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_save',
                                        disabled: me.readOnly,
                                        text: i18n.getKey('confirm'),
                                        handler: me.formConfig.saveHandler || function (btn) {
                                            var form = btn.ownerCt.ownerCt;
                                            var win = form.ownerCt;
                                            if (form.isValid()) {
                                                var data = {};
                                                data = form.getValue();
                                                win.outGrid.store.proxy.data ? null : win.outGrid.store.proxy.data = [];
                                                var isExtra = false;
                                                var identity = win.gridField.identityField;
                                                if (identity) {
                                                    win.outGrid.store.proxy.data.map(function (item, index) {
                                                        if (win.createOrEdit == 'edit' && win.record.index == index) {
                                                            //编辑自己时,不处理当前自己这条记录
                                                        } else {
                                                            if (item[identity] == data[identity]) {
                                                                Ext.Msg.alert('提示', `已经存在相同${identity}值的配置`);
                                                                isExtra = true;
                                                            }
                                                        }

                                                    });
                                                }
                                                if (isExtra) {
                                                    return;
                                                }
                                                console.log(data);
                                                if (win.createOrEdit == 'create') {
                                                    win.outGrid.store.proxy.data.push(data);
                                                } else {
                                                    win.outGrid.store.proxy.data[win.record.index] = data;
                                                }
                                                win.outGrid.store.load();
                                                win.close();
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_cancel',
                                        text: i18n.getKey('cancel'),
                                        handler: function (btn) {
                                            var form = btn.ownerCt.ownerCt;
                                            var win = form.ownerCt;
                                            win.close();

                                        }
                                    }
                                ]
                            }, me.formConfig)
                        ]);
                        if (me.createOrEdit == 'edit') {
                            me.setValueHandler(me.record.getData());
                        }
                        me.resumeLayouts();
                        me.doLayout();
                    }
                },
            }, winConfig));
            win.show();
        };

        if (!me.actionEditHidden) {
            columnsAction.push(
                {
                    itemId: 'actionedit',
                    iconCls: me.readOnly ? 'icon_query' : 'icon_edit icon_margin',  // Use a URL in the icon config
                    tooltip: me.readOnly ? i18n.getKey('check') : 'Edit',
                    isDisabled: me.gridConfig.editActionDisabled || Ext.emptyFn,
                    handler: me.gridConfig.editHandler || function (view, rowIndex, colIndex, icon, event, record) {
                        var grid = view.ownerCt;
                        me.gridConfig.beforeOpenEditWindowHandler ? me.gridConfig.beforeOpenEditWindowHandler() : null;
                        me.createWin(Ext.Object.merge({
                            createOrEdit: 'edit',
                            gridField: me,
                            outGrid: grid,
                            readOnly: me.readOnly,
                            record: record,
                        }, me.winConfig));
                    }
                },
            )
        }

        if (!me.actionRemoveHidden) {
            columnsAction.push(
                {
                    iconCls: 'icon_remove icon_margin',
                    itemId: 'actionremove',
                    tooltip: 'Remove',
                    disabled: me.readOnly,
                    isDisabled: me.gridConfig.deleteActionDisabled || Ext.emptyFn,
                    handler: me.gridConfig.deleteHandler || function (view, rowIndex, colIndex) {
                        var store = view.getStore();
                        store.removeAt(rowIndex);
                        if (store.proxy.data) {//处理本地数据
                            store.proxy.data.splice(rowIndex, 1);
                        }
                        store.load();
                    }
                }
            )
        }
        if (!me.actionCopyHidden) {
            columnsAction.push({
                iconCls: 'icon_copy icon_margin',
                itemId: 'actionCopy',
                tooltip: 'Copy',
                disabled: me.readOnly,
                isDisabled: me.gridConfig.copyActionDisabled || Ext.emptyFn,
                handler: me.gridConfig.copyHandler || function (view, rowIndex, colIndex, actionCol, event, record) {
                    var store = view.getStore();
                    var data = Ext.clone(record.getData());
                    store.removeAt(rowIndex);
                    if (store.proxy.data) {//处理本地数据
                        store.proxy.data.push(data);
                        store.load();
                    }
                }
            })
        }
        me.gridConfig.columns = [{
            xtype: 'actioncolumn',
            itemId: 'actioncolumn',
            width: columnsAction.length * 30,
            sortable: false,
            tdCls: 'vertical-middle',
            resizable: false,
            menuDisabled: true,
            hidden: me.actionHidden,
            items: columnsAction
        }].concat(me.gridConfig.columns);

        me.gridConfig = Ext.Object.merge({
            readOnly: me.readOnly,
            //注意，这是为了让滚动条在需要的时候会显示
            bodyStyle: {
                'overflowY': 'visible',
                'overflowX': 'hidden',//如果和overflowY配置值相同，会被合并为overflow配置，然后被autoScroll配置覆盖
            },
            showColumnHeaders: function (grid, className) {
                var headerCt = grid.headerCt;
                var columnHeaders = headerCt.query('headercontainer');
                Ext.each(columnHeaders, function (header) {
                    header.show();
                });
                className.forEach(item => {
                    grid.removeCls(item);
                })
            },
            hidenColumnHeaders: function (grid, className) {
                className.forEach(item => {
                    grid.cls = item;
                    grid.addCls(item);
                })
            },
            listeners: {
                afterrender: function (comp) {
                    const store = comp.store,
                        bottomBar = comp.getDockedItems('toolbar[dock="bottom"]');

                    if (me.isEmptyHiddenGrid) {
                        if (!store.getCount()) {
                            comp.hidenColumnHeaders(comp, [
                                'hide-header',
                                'hide-border',
                                'hide-toolbar-border',
                                'hide-grid-header-ct'
                            ]);
                            !Ext.isEmpty(bottomBar) && bottomBar[0].hide();
                        }

                        store.on('datachanged', function (store, eOpts) {
                            if (store.getCount()) {
                                comp.showColumnHeaders(comp, [
                                    'hide-header',
                                    'hide-border',
                                    'hide-toolbar-border',
                                    'hide-grid-header-ct',
                                ]);
                                !Ext.isEmpty(bottomBar) && bottomBar[0].show();
                            } else {
                                comp.hidenColumnHeaders(comp, [
                                    'hide-header',
                                    'hide-border',
                                    'hide-toolbar-border',
                                    'hide-grid-header-ct',
                                ]);
                                !Ext.isEmpty(bottomBar) && bottomBar[0].hide();
                            }
                        })
                    }

                },
            }
        }, me.gridConfig);

        me.gridConfig.tbar = Ext.Object.merge({
            xtype: 'uxstandardtoolbar',
            disabled: me.readOnly,
            hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
            btnCreate: {
                disabled: me.readOnly,
                handler: me.gridConfig.addHandler || function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    me.gridConfig.beforeOpenEditWindowHandler ? me.gridConfig.beforeOpenEditWindowHandler() : null;
                    me.createWin(Ext.Object.merge({
                        createOrEdit: 'create',
                        gridField: me,
                        outGrid: grid,
                        readOnly: me.readOnly,
                        record: null,
                        data: null,
                    }, me.winConfig));
                }
            }
        }, me.gridConfig.tbar);

        me.callParent();
    }
})
