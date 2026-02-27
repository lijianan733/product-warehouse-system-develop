Ext.define("CGP.mmaterialprocess.technology.view.InfoTab", {
    extend: "Ext.tab.Panel",
    alias: 'widget.technologyinfotab',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    editOrNew: 'add',
    initComponent: function () {
        var me = this;
        var techId = me.getQueryString('techId');
        var isOnly = me.getQueryString('isOnly');
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.technology.controller.Controller');
        me.tbar = Ext.create('Ext.toolbar.Toolbar', {
            items: [
                {
                    itemId: 'btnSave',
                    text: i18n.getKey('save'),
                    disabled: true,
                    iconCls: 'icon_save',
                    handler: function (comp) {
                        var tab = comp.ownerCt.ownerCt;
                        var baseInfo = tab.getComponent('baseInfo');
                        var treePanel = tab.ownerCt.getComponent('catalogTree');
                        //var rtTypeForm = tab.getComponent('rtType').down('form');
                        var data = baseInfo.getValue();
                        var optionalDevices = baseInfo.getComponent('optionalDevices').getArrayValue();
                        data.optionalDevices = optionalDevices;
                        if (me.data.clazz == 'com.qpp.qris.eds.domain.tech.TechRouting') {
                            data.children = tab.getComponent('techChildren').getValue();
                        } else if (me.data.clazz == 'com.qpp.qris.eds.domain.tech.TechType' || me.data.clazz == 'com.qpp.qris.eds.domain.tech.Tech') {
                            var spuRtType = tab.getComponent('rtTypeObject').getValue();
                            Ext.Object.merge(data, spuRtType);
                        }
                        data.clazz = me.data.clazz;
                        if (data.techType) {
                            data.techType = {
                                idReference: data.techType,
                                clazz: 'com.qpp.qris.eds.domain.tech.TechType'
                            };
                        } else {
                            delete data.techType;
                        }

                        if (data.categories && data.categories.length == 0) {
                            delete data.categories;
                        }
                        if (data.optionalDevices && data.optionalDevices.length == 0) {
                            delete me.data.optionalDevices;
                            delete data.optionalDevices;

                        }
                        if (baseInfo.isValid()) {
                            if (me.editOrNew == 'modify') {
                                var resultData = Ext.Object.merge(me.data, data);
                                if (resultData.rtObject && Ext.Object.isEmpty(resultData.rtObject.objectJSON)) {
                                    delete resultData.rtObject;
                                }
                                controller.updateTech(resultData, me);
                            } else if (me.editOrNew == 'add') {
                                if (data.rtObject && Ext.Object.isEmpty(data.rtObject.objectJSON)) {
                                    delete data.rtObject;
                                }
                                controller.newTech(data, me);
                            }
                        } else {
                            var formValidArr = new Ext.util.MixedCollection();
                            formValidArr.add('baseInfo', baseInfo.isValid());
                            formValidArr.eachKey(function (key, item) {
                                if (item == false) {
                                    tab.setActiveTab(key);
                                    return;
                                }
                            });
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('lastStep'),
                    iconCls: 'icon_previous_step',
                    hidden: Ext.isEmpty(me.selectTypeWin),
                    handler: function () {
                        me.ownerCt.destroy();
                    }
                }, {
                    xtype: 'multilanguage_button',
                    hidden: Ext.isEmpty(techId),
                    width: 100,
                    itemId: 'multilanguage_button',
                    btnAlwaysShow: false,
                    webType: 'QRIS',
                    objectClazz: '',//com.qpp.qris.eds.domain.tech.TechType com.qpp.qris.eds.domain.tech.Tech
                    objectId: ''
                }
            ]
        });

        me.callParent(arguments);
        if (isOnly == 'true') {
            me.editOrNew = 'modify';
            controller.showTechInfo(me, techId);
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        if (!me.componentInit)
            me.addItem(data);
        me.setTitle(i18n.getKey('technology') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);
        });


        //me.setActive(me.items.items[0]);

    },
    addItem: function (data) {
        var me = this;
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var multilanguage_button = me.child("toolbar").getComponent("multilanguage_button");
        var baseInfo = Ext.create('CGP.mmaterialprocess.technology.view.BaseInfo', {
            editOrNew: me.editOrNew
        });
        var routingChildren = Ext.create('CGP.mmaterialprocess.technology.view.RoutingChildren');
        if (data.clazz == 'com.qpp.qris.eds.domain.tech.TechType' || data.clazz == 'com.qpp.qris.eds.domain.tech.Tech') {
            var spuRtType = Ext.create('CGP.mmaterialprocess.technology.view.RtObject', {
                type: data.clazz,
                hidden: data.clazz == 'com.qpp.qris.eds.domain.tech.Tech'
            });
            me.add([baseInfo, spuRtType]);
            multilanguage_button.objectClazz = data.clazz;
            multilanguage_button.objectId = data._id;
            multilanguage_button.checkIsNeedMultiLanguage(multilanguage_button.objectId, multilanguage_button.objectClazz, multilanguage_button.btnAlwaysShow);
        } else if (data.clazz == 'com.qpp.qris.eds.domain.tech.TechRouting') {
            me.add([baseInfo, routingChildren]);
        }


        me.componentInit = true;
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});
