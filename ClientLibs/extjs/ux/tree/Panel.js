Ext.define('Ext.ux.tree.Panel', {
    extend: 'Ext.tree.Panel'
    , alias: 'widget.uxtreepanel'

    , mixins: {
        configurable: 'Ext.ux.util.Configurable'
    }

    , cfgModel: 'Ext.ux.configuation.ViewConfigModel'

    /* @cfg tree texts */
    , treeText: {
        deleteConfirm: 'Confirm to delete?'
        , deleteSelectedComfirm: 'Confirm to delete selected?'
        , comfirmCaption: 'Confirm'
        , deleteSuccess: 'Delete Successfully'
    }

    /* @cfg default configurations */
    , config: {
        header: false
        , showRowNum: true
        , editAction: true
        , deleteAction: true
        , editActionHandler: Ext.emptyFn
        , addActionHandler: Ext.emptyFn
        , columns: [{}]
        , filter: {}
        , editDisabled: Ext.emptyFn
        , deleteDisabled: Ext.emptyFn
        , addDisabled: Ext.emptyFn()
    }
    , constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me._columns = config.columns;
        config.columns = []; //在loadConfigData中重新生成columns
        me.callParent([config]);
        var p = me.getStore().getProxy();
        if (Ext.isEmpty(p.filter))
            p.filter = me.filter;
        if (me.remoteCfg && (me.cfgStore || me.cfgProxy || me.cfgData)) {
            me.loadConfig();
        } else {
            var data = [];
            Ext.Array.forEach(me._columns, function (c) {
                data.push({
                    data: {
                        Configuration: c
                    }
                });
            });
            me.loadConfigData(data);
        }
        if (me.expanedOnLoad) {
            me.on('load', function (tree, node, records, successful, eOpts) {
                function expand(n) {
                    if (!n.isLeaf() && !Ext.isEmpty(n.childNodes)) {
                        n.expand(false);
                    }
                    var c = n.childNodes || [];
                    for (var i = 0; i < c.length; i++) {
                        expand(c[i]);
                    }
                }
                if (node.isRoot())
                    expand(node);
            });
        }
    }
    , loadConfigData: function (records) {
        var me = this, columns = [], headerCt = me.headerCt;
        if (me.config.showRowNum)
            columns.push({ xtype: 'rownumberer', itemId: 'rownumberer' });
        if (me.config.deleteAction || me.config.editAction||me.config.addAction) {
            var action = { xtype: 'actioncolumn', itemId: 'actioncolumn', sortable: false, items: [] }, width = 0;
            if (me.config.editAction) {
                width += 20;
                action.items.push({
                    iconCls: 'icon_edit icon_margin'
                    , itemId: 'actionedit'
                    , tooltip: 'Edit'
                    , handler: me.config.editActionHandler
                    , isDisabled: me.config.editDisabled
                });
            }
            if (me.config.deleteAction) {
                width += 20;
                action.items.push({
                    iconCls: 'icon_remove icon_margin'
                    , itemId: 'actiondelete'
                    , isDisabled: me.config.deleteDisabled
                    , handler: function (view, rowIndex, colIndex, actionItem, event, record, row) {
                        Ext.MessageBox.confirm(me.treeText.comfirmCaption, me.treeText.deleteConfirm, function (btn) {
                            if (btn == 'yes') {
                                var loadMask = view.setLoading(true);
                                record.destroy({
                                    action: "destroy"
                                    ,params:{
                                        id:record.id
                                    }
                                    , callback: function (o, m,s) {
                                        loadMask.hide();

                                        if (o.hasException) {
                                            var msg = Ext.ux.util.getMsg(o);
                                            if (msg) Ext.ux.util.prompt(msg);
                                        }
                                        else
                                            Ext.ux.util.prompt(me.treeText.deleteSuccess)
                                    }
                                });
                            }
                        });
                    }
                });
            }
            if (me.config.addAction) {
                width += 20;
                action.items.push({
                    iconCls: "icon_add"
                    , itemId: "actionadd"
                    , isDisabled: me.config.addDisabled
                    , handler: me.config.addActionHandler
                });
            }
            action.width = width;
            columns.push(action);
        }
        Ext.each(records, function (item) {
            columns.push(me.getColumn(item.data));
        }, this);
        me.reconfigure(null, columns);
    }

    , showConfigError: function (msg) {
        var item = Ext.ComponentManager.create({ html: '<span>' + this.configErrorText + ':<br/>' + msg + '</span>', dock: 'top' }, 'container');
        this.addDocked(item);
    }

    /* @protected */
    , getColumn: function (obj) {
        var cfg;
        try {
            if (Ext.isObject(obj['Configuration']))
                cfg = obj['Configuration'];
            else {
                eval('cfg = {' + obj['Configuration'] + '}');
                cfg.text = obj['HeaderText'];
                cfg.dataIndex = obj['DataField'];
                cfg.itemId = obj['ItemId'];
                cfg.xtype = obj['XType'];
                cfg.hidden = !obj['Visible'];
            }
        }
        catch (e) {
            //<debug>
            Ext.Error.raise("Error in Ext.ux.tree.Panel's getColumn");
            //</debug>
        }
        return cfg;
    }
    , destorySelected: function () {
        var me = this, view = me.getView();
        Ext.MessageBox.confirm(me.treeText.comfirmCaption, me.treeText.deleteSelectedComfirm, function (btn) {
            if (btn == 'yes') {
                debug(me.getSelectionModel());
            }
        });
    }
});