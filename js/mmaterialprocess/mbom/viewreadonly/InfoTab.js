Ext.Loader.syncRequire(['Ext.ux.form.GridField',
    'CGP.mmaterialprocess.mbom.model.BomItem',
    'CGP.mmaterialprocess.mbom.override.NodeInterface',
    'CGP.mmaterialprocess.mbom.override.Model',
    'CGP.mmaterialprocess.mbom.override.TreeStore',
    'CGP.mmaterialprocess.mbom.model.MaterialDetail',
    'CGP.mmaterialprocess.mbom.viewreadonly.MaterialCategoryGridField',
    'CGP.common.commoncomp.MultiLanguageButton'
]);
Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.InfoTab", {
    extend: "Ext.tab.Panel",
    alias: 'widget.materialinfo',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.controller.Controller');
        me.tbar = Ext.create('Ext.toolbar.Toolbar', {
            items: [
                {
                    itemId: 'reset',
                    text: i18n.getKey('reset'),
                    iconCls: 'icon_reset',
                    handler: function () {
                        Ext.Msg.confirm('提示', '是否恢复成上次保存的数据？', callback);

                        function callback(id) {
                            if (id === 'yes') {
                                me.refreshData(me.data, me.data.isLeaf)
                            }
                        }
                    }
                }
            ]
        });
        me.listeners = {
            tabchange: function (thisTab, newPanel, oldPanel) {
                var tbar = thisTab.getDockedItems('toolbar[dock="top"]')[0];
                if (newPanel.itemId == 'spuRtTypeObject') {
                    newPanel.getStore().initSortable();
                    newPanel.getStore().sort('value', 'DESC');
                }
                if (newPanel.itemId == 'bomItemDecisionTree') {
                    tbar.hide();
                } else {
                    tbar.show();
                }
            }
        };
        var materialId = me.getQueryString('materialId');
        var isLeaf = me.getQueryString('isLeaf');
        var parentId = me.getQueryString('parentId');
        var isOnly = me.getQueryString('isOnly');
        me.callParent(arguments);
        if (materialId && isOnly == 'true') {//有单独传物料过来，证明是单独的编辑物料界面
            controller.showMaterialInfo(me, materialId, isLeaf, parentId);
        }
    },
    refreshData: function (data) {
        var me = this;
        me.data = data;
        if (me.data.parent) {
            me.data.parentId = me.data.parent.idReference;
        }
        if (!me.componentInit)
            me.addItem(data);
        var type_valueEx = data.type;
        me.setTitle(i18n.getKey('produce') + i18n.getKey('material') + ':' + data.name);
        var bomItemDecisionTree = me.getComponent('bomItemDecisionTree');
        if (data.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
            me.remove(bomItemDecisionTree);
            bomItemDecisionTree = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.MbidecisionPanel', {
                materialId: data._id
            });
            me.add(bomItemDecisionTree);
        } else {
            if (bomItemDecisionTree) {
                me.remove(bomItemDecisionTree);
            }
        }
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);
        });
        console.log(data.type);
        var type = data.type;
        var clazz = data.clazz;
        data.type = type_valueEx;//其他地方把数据改了，现在改回来
        var id = data._id;
        var isLeaf = data.hasChildren ? false : true;
        var name = data.name;
        var state = data.state;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        var options = toolbar.getComponent('options');
        var multilanguage = toolbar.getComponent('multilanguage');
        console.log(data.state);
        toolbar.remove(options);
        toolbar.remove(multilanguage);
        options = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.OptionsMenu', {
            MMId: id,
            name: name,
            isLeaf: isLeaf,
            clazz: clazz,
            itemId: 'options',
            state: state,
            infoTab: me,
            isReadOnly:data.isReadOnly,
        });
        var multiLangue = Ext.create('CGP.common.commoncomp.MultiLanguageButton', {
                btnAlwaysShow: true,
                iconCls: 'icon_multilangual',
                text: i18n.getKey('multilanguage'),
                webType: 'QRIS',
                objectClazz: data.clazz,
                objectId: id,
                itemId: 'multilanguage',
                handler: function (btn) {
                    var clazz = btn.objectClazz.split('.').pop();
                    JSOpen({
                        id: 'edit' + '_multiLanguage',
                        url: path + 'partials/multilanguage/main.html' +
                            '?objectClazz=' + btn.objectClazz +
                            '&objectId=' + btn.objectId +
                            '&webType=' + btn.webType,
                        title: i18n.getKey('multilanguage') + '(' + clazz + ')',
                        refresh: true
                    })
                },
            }
        );
        toolbar.add([options, multiLangue]);
        me.setActive(me.items.items[0]);


    },
    addItem: function (data) {
        var me = this;
        var baseInfo = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.BaseInfo');
        var bomItem = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.BomItem', {
            data: data
        });
        var spuRtType = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.information.SpuRtTypeObject');
        if (data.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
            var bomItemDecisionTree = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.MbidecisionPanel', {
                materialId: data._id
            });
            me.add([baseInfo, bomItem, spuRtType, bomItemDecisionTree]);
        } else {
            me.add([baseInfo, bomItem, spuRtType]);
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
