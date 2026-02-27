/**
 * Created by nan on 2019/3/27.
 */
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.AddNewNodeWindow', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('add') + i18n.getKey('new') + i18n.getKey('node'),
    constrain: true,
    modal: true,
    width: 700,
    height: '70%',
    layout: 'fit',
    treePanel: null,
    treeNodeId: null,
    treeNode: null,//对应的tree数据
    record: null,
    clazz: null,
    oringinRecord: null,//对应的非tree数据
    isRoot: false,//是否在根节点添加
    rootMaterialData: null,//是否在根节点物料数据
    initComponent: function () {
        var me = this;
        me.items = [Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.MBINodeForm', {
            header: false,
            itemId: 'form',
            clazzStore: Ext.create('Ext.data.Store', {
                fields: ['display', 'value'],
                data: [
                    {
                        display: 'MBINode',
                        value: 'com.qpp.qris.eds.domain.decisionNode.MBINode'
                    },
                    {
                        display: 'MBICondition',
                        value: 'com.qpp.qris.eds.domain.decisionNode.MBICondition'
                    }
                ]
            })
        })];
        me.bbar = [
            '->',
            {
                xtype: 'button',
                iconCls: 'icon_save',
                itemId: 'save',
                text: i18n.getKey('save'),
                handler: function (view) {
                    var win = view.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var data = form.getValues();
                        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.controller.Controller');
                        controller.addNewTreeNode(data, win.treePanel, win);
                    }

                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_cancel',
                itemId: 'cancel',
                text: i18n.getKey('cancel'),
                handler: function (view) {
                    var win = view.ownerCt.ownerCt;
                    win.close();
                }
            }

        ]
        me.callParent();

    }
})
