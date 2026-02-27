/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.view.BomTreeCenterPanel', {
    extend: 'Ext.panel.Panel',
    layout: 'fit',
    treePanel: null,
    record: null,
    region: 'center',
    treeNode: null,//树中的节点
    createOrEdit: 'create',
    controller: Ext.create('CGP.mmaterialprocess.umuinstance.controller.Controller'),
    title: false,
    header: false,
    mask: null,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.umuinstance.controller.Controller');
        var baseInfoForm = Ext.create('CGP.mmaterialprocess.umuinstance.view.BaseInfoForm', {
            title: i18n.getKey('baseInfo'),
            itemId: 'baseInfoForm'
        });
        var bomItemGrid = Ext.create('CGP.mmaterialprocess.umuinstance.view.BomItemGrid', {
            title: i18n.getKey('bomItem'),
            itemId: 'bomItemGrid'
        });
        var editBomItemForm = Ext.create('CGP.mmaterialprocess.umuinstance.view.EditBomItemForm', {
            hidden: false,
            title: i18n.getKey('bomItem'),
            itemId: 'editBomItemForm'
        });
        me.items = [{
            xtype: 'tabpanel',
            hidden: true,
            createOrEdit: 'create',
            recordId: null,
            record: null,
            header: false,
            setValue: function (data) {
                var tab = this;
                var toolbar = tab.getDockedItems('toolbar[dock="top"]')[0];
                for (var i = 0; i < tab.items.items.length; i++) {
                    var item = tab.items.items[i];
                    toolbar.items.items[0].setDisabled(true);
                    if (data.clazz == 'com.qpp.qris.prepss.domain.material.UMUInstance') {//umu里的数据
                        if (item.itemId != 'editBomItemForm') {
                            item.setReadOnly(true);
                            item.tab.show();
                            item.show();
                            tab.setActiveTab(0);
                            item.setValue(data);
                        } else {
                            item.tab.hide();
                            item.hide();
                        }
                    } else {//bomItem里的数据
                        if (item.itemId == 'editBomItemForm') {
                            item.setReadOnly(true);
                            item.tab.show();
                            item.show();
                            item.setValue(data);
                        } else {
                            item.tab.hide();
                            item.hide();
                        }
                    }
                }
            },
            tbar: [
                {
                    xtype: 'button',
                    iconCls: 'icon_save',
                    text: i18n.getKey('save'),
                    handler: function (btn) {
                        var tab = btn.ownerCt.ownerCt;
                        controller.saveValue(tab);
                    }
                }
            ],
            itemId: 'tabPanel',
            items: [
                baseInfoForm,
                bomItemGrid,
                editBomItemForm
            ]
        }];
        me.callParent();
    }
})
