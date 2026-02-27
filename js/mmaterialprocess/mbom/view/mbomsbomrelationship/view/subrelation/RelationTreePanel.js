Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.RelationTreePanel", {
    extend: "Ext.panel.Panel",
    /*
        requires: ['CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.config.Config'],
    */
    //region: 'center',
    width: '90%',
    height: 700,
    border: false,
    layout: {
        type: 'border',
    },
    initComponent: function () {
        var me = this;
        me.title = false;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        me.mmtId = me.data.mmtId;
        me.smtId = me.data.smtId;
        var smtStore = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.SellBomTreeStore', {
            root: {
                _id: me.smtId,
                id: me.smtId,
                name: 'root',
                type: 'MaterialType',
                clazz: 'com.qpp.cgp.domain.bom.MaterialType',
                icon: '../../../mbom/icon/M1.png'
            }
        });
        var mmtSubTree = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.MmtFilterNodesGrid', {
            mmtId: me.mmtId,
            region: 'center',
        });
        me.mmtSubTree = mmtSubTree;
        var smtSubTree = Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.BomTree", {
            store: smtStore,
            region: 'west',
            materialId: me.smtId,
            width: 350,
            bomName: '销售物料结构',
            rootVisible: true,
            selModel: {
                checkModel: 'single',
                mode: 'SINGLE'
            },
            itemId: 'smtBomTree',
            bomType: 'sm',
            listeners: {
                'afterrender': function (view) {
                    view.expandAll();
                }
            }
        });
        me.smtSubTree = smtSubTree;
        var buttonPanel = Ext.create("Ext.panel.Panel", {
            layout: 'column',
            bodyStyle: 'margin-top:200px',
            border: false,
            width: 20,
            defaults: {
                columnWidth: 1
            },
            flex: 0.06,
            items: [
                {
                    xtype: 'button',
                    text: " ",
                    disabled: true,
                    iconCls: 'icon_ux_right',
                    handler: function (button) {

                    }
                }
            ]
        });
        me.items = [smtSubTree, mmtSubTree];

        me.callParent(arguments);
    },
    getValue: function () {
        var me = this;
        var data = {};
        //var fullMmtPath = me.mmtSubTree.getValue(true);
        var smtPath = me.smtSubTree.getValue(false);
        //data.fullMmtPath = fullMmtPath;
        data.smtPath = smtPath;
        data.actualMmtPaths = [];
        data.actualMmtPaths = me.mmtSubTree.getValue();
        /*Ext.Array.each(fullMmtPath, function (item) {
            data.mmtPath.push(me.mmtSubTree.getSimplePath(item));
        });
        if (Ext.isEmpty(fullMmtPath) || Ext.isEmpty(smtPath)) {
            return false;
        }*/
        return data;
    },
    setValue: function (data) {
        var me = this;
        //me.mmtSubTree.selectNode(data.fullMmtPath);
        //me.mmtSubTree.data = data;
        me.mmtSubTree.setValue(data);
        me.smtSubTree.selectNode(data.smtPath);
    }
});
