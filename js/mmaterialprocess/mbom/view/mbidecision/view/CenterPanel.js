/**
 * Created by nan on 2019/3/21.
 *
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.mbidecision.view.MBINodeForm']);
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.CenterPanel', {
    extend: 'Ext.panel.Panel',
    itemId: 'centerTabPanel',
    layout: 'fit',
    treePanel: null,
    record: null,//数据记录
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller'),
    title: false,
    header: false,
    /*tbar: {
        hidden: true,
        items: [
            {
                xtype: 'button',
                iconCls: 'icon_save',
                itemId: 'btnSave',
                text: i18n.getKey('save'),
                handler: function (view) {
                    var centerPanel = view.ownerCt.ownerCt;
                    var centerTabPanel = centerPanel.getComponent('centerTabPanel');
                    var data = centerTabPanel.getValues();
                    if (data) {
                        centerPanel.controller.saveCenterPanel(data, centerPanel, centerPanel.treePanel)
                    }
                }
            }
        ]
    },*/
    mask: null,
    listeners: {
        afterRender: function (view) {
            view.treePanel = view.ownerCt.getComponent('treePanel');
            //view.mask.show();
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            /*{
                xtype: 'tabpanel',
                hidden: true,
                itemId: 'centerTabPanel',
                getValues: function () {
                    var me = this;
                    var result = {};
                    var isValid = true;
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        if (item.isValid()) {
                            result = Ext.Object.merge(result, item.getValues());
                        } else {
                            isValid = false;
                        }
                    }
                    if (isValid) {
                        return result;

                    } else {
                        return false;
                    }
                },
                items: [
                    {
                        xtype: 'mbinodeform'
                    }
                ],
                refreshData: function (data) {
                    me.items.items[0].show();
                    me.getDockedItems('toolbar[dock="top"]')[0].show();
                    var centerTabPanel = me.getComponent('centerTabPanel');
                    if (data) {//编辑
                        me.createOrEdit = 'edit';
                        for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                            var item = centerTabPanel.items.items[i];
                            item.setValue(data);
                        }
                    } else {//新建
                        me.createOrEdit = 'create';
                        for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                            var item = centerTabPanel.items.items[i];
                            item.setValue(data);
                        }
                    }

                }
            }*/
        ];
        me.callParent();
        me.mask = new Ext.LoadMask(me, {msg: false, useMsg: false});
    },
    /*    refreshData: function (data) {
            console.log(data)
            var me = this;
            me.items.items[0].show();
            me.getDockedItems('toolbar[dock="top"]')[0].show();
            var centerTabPanel = me.getComponent('centerTabPanel');
            if (data) {//编辑
                me.createOrEdit = 'edit';
                for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                    var item = centerTabPanel.items.items[i];
                    item.setValue(data);
                }
            } else {//新建
                me.createOrEdit = 'create';
                for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                    var item = centerTabPanel.items.items[i];
                    item.setValue(data);
                }
            }

        },*/
    refreshData: function (data, record) {
        var me = this;
        var type = data.type;
        me.data = data;
        me.removeAll();
        if (!me.componentInit)
            me.addItem(data, record);
        //me.setTitle(i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data, record);
        });

        me.setActive(me.items.items[0]);

    },
    addItem: function (data, record) {
        var me = this;
        /*var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);*/

        if (data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition' || data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MBINode') {
            var mbiDecision = Ext.widget({
                    xtype: 'tabpanel',
                    hidden: true,
                    itemId: 'centerTabPanel',
                    getValues: function () {
                        var me = this;
                        var result = {};
                        var isValid = true;
                        for (var i = 0; i < me.items.items.length; i++) {
                            var item = me.items.items[i];
                            if (item.isValid()) {
                                result = Ext.Object.merge(result, item.getValues());
                            } else {
                                isValid = false;
                            }
                        }
                        if (isValid) {
                            return result;

                        } else {
                            return false;
                        }
                    },
                    items: [
                        {
                            xtype: 'mbinodeform'
                        }
                    ],
                    tbar: [
                        {
                            xtype: 'button',
                            iconCls: 'icon_save',
                            itemId: 'btnSave',
                            text: i18n.getKey('save'),
                            handler: function (view) {
                                var centerPanel = me;
                                var centerTabPanel = centerPanel.getComponent('centerTabPanel');
                                var data = centerTabPanel.getValues();
                                if (data) {
                                    centerPanel.controller.saveCenterPanel(data, centerPanel, centerPanel.treePanel)
                                }
                            }
                        }
                    ],
                    refreshData: function (data) {
                        me.items.items[0].show();
                        //me.getDockedItems('toolbar[dock="top"]')[0].show();
                        var centerTabPanel = me.getComponent('centerTabPanel');
                        if (data) {//编辑
                            me.createOrEdit = 'edit';
                            for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                                var item = centerTabPanel.items.items[i];
                                item.setValue(data);
                            }
                        } else {//新建
                            me.createOrEdit = 'create';
                            for (var i = 0; i < centerTabPanel.items.items.length; i++) {
                                var item = centerTabPanel.items.items[i];
                                item.setValue(data);
                            }
                        }

                    }
                }
            );
            me.add(mbiDecision);
        } else {
            var bomItemInfoTab = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.EditBomItemTab', {
                data: data,
                itemId: 'bomItemInfoTab',
                store: me.store,
                record:me.record,
                centerPanel: me,
                treePanel: me.treePanel,
                rootVisible: false,
                materialScopeType: data.materialScope ? data.materialScope.clazz : '',
                bomItemType: me.data.clazz,
                selectTypeWin: null,
                materialData: null,
                rootNode: null,
                editOrNew: 'modify'
            });
            me.add(bomItemInfoTab);
        }

        me.componentInit = false;
    }
})
