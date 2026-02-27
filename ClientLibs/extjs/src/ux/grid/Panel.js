Ext.define('Ext.ux.grid.Panel', {
    extend: 'Ext.grid.Panel',
    alias: 'widget.uxgrid'

    ,
    mixins: {
        configurable: 'Ext.ux.util.Configurable'
    }

    ,
    viewConfig: {
        enableTextSelection: true
    },
    cfgModel: 'Ext.ux.configuation.ViewConfigModel'

    /* @cfg grid texts */
    ,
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

    /* @cfg default configurations */
    ,
    config: {
        header: false,
        showRowNum: true,
        editAction: true,
        deleteAction: true,
        editActionHandler: Ext.emptyFn,
        //行默认属性
        columnDefaults: {
            tdCls: 'vertical-middle'
        },
        columns: [{}],
        filter: {},
        pagingBar: true,
        multiSelect: true,
        selType: 'checkboxmodel',
        editDisabled: Ext.emptyFn,
        deleteDisabled: Ext.emptyFn
    },
    constructor: function (config) {
        var me = this;
        initResource(me.gridText);
        me.initConfig(config);
        me._columns = config.columns;
        config.columns = []; //在oadConfigData中重新生成columns


        me.callParent(arguments);
        me.getStore().on('beforeload',function(){
            var p = me.getStore().getProxy();
            if (Ext.isEmpty(p.filter)){
                p.filter = me.filter;
            }
        })
        /*var p = me.getStore().getProxy();
        if (Ext.isEmpty(p.filter)){
            p.filter = me.filter;
        }*/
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
            me.dockedItems.push({
                xtype: 'pagingtoolbar',
                store: me.getStore(), // same store GridPanel is using
                dock: 'bottom',
                displayInfo: true,
                height: 40,
                inputItemWidth: 45,
                width: 500
            });
        }

        me.callParent(arguments);
        me.toolbar = me.down('uxstandardtoolbar');

    },
    loadConfigData: function (records) {
        var me = this,
            columns = [],
            headerCt = me.headerCt;
        if (me.config.showRowNum)
            columns.push({
                xtype: 'rownumberer',
                autoSizeColumn: false,
                itemId: 'rownumberer',
                width: 45,
                resizable: true,
                menuDisabled: true,
                tdCls: 'vertical-middle'
            });
        if (me.config.deleteAction || me.config.editAction) {
            var action = {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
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
                action.items.push({
                    iconCls: 'icon_edit icon_margin',
                    itemId: 'actionedit',
                    tooltip: me.gridText.edit,
                    handler: me.config.editActionHandler,
                    isDisabled: me.config.editDisabled
                });
            }
            //gridcolumn上的删除
            if (me.config.deleteAction) {
                width += 30;
                action.items.push({
                    iconCls: 'icon_remove icon_margin',
                    itemId: 'actiondelete',
                    tooltip: me.gridText.destroy,
                    isDisabled: me.config.deleteDisabled,
                    handler: function (view, rowIndex, colIndex) {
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
                                            Ext.ux.util.prompt(o.proxy.reader.rawData.message);
                                            store.reload({
                                                callback: function() {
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
    }

    ,
    showConfigError: function (msg) {
        var item = Ext.ComponentManager.create({
            html: '<span>' + this.configErrorText + ':<br/>' + msg + '</span>',
            dock: 'top'
        }, 'container');
        this.addDocked(item);
    }

    /* @protected */
    ,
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
                    store.remove(store.getById(key));
                }, this);
                store.sync({
                    callback: function (o, m) {
                        view.loadMask.hide();
                        if (o.proxy.reader.rawData.success) {
                            var msg = Ext.ux.util.getMsg(o);
                            //if (msg) Ext.ux.util.prompt(msg);
                            Ext.ux.util.prompt('删除成功！');
                        } else {
                            Ext.ux.util.prompt(o.proxy.reader.rawData.message);
                            store.reload({
                                callback: function() {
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