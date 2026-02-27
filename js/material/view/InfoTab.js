Ext.Loader.syncRequire([
    'Ext.ux.form.GridField',
    'CGP.material.model.BomItem',
    'CGP.material.override.NodeInterface',
    'CGP.material.override.Model',
    'CGP.material.override.TreeStore',
    'CGP.material.view.information.views.MaterialOperationBtn'
]);
Ext.define("CGP.material.view.InfoTab", {
    extend: "Ext.tab.Panel",
    alias: 'widget.materialinfo',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    bomTreeRecord: null,//记录在bomTreePanel中选择的节点
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.material.controller.Controller');

        me.tbar = Ext.create('Ext.toolbar.Toolbar', {
            items: [
                {
                    itemId: 'btnSave',
                    text: i18n.getKey('save'),
                    disabled: true,
                    iconCls: 'icon_save',
                    handler: function (comp) {
                        var tab = comp.ownerCt.ownerCt,
                            baseInfo = tab.getComponent('baseInfo'),
                            thumbnail = baseInfo.getComponent('thumbnail'),
                            isSubassembly = baseInfo.getComponent('isSubassembly'),
                            dynamicThumbnail = baseInfo.getComponent('dynamicThumbnail'),
                            dynamicThumbnailValue = dynamicThumbnail.diyGetValue(),
                            dynamicThumbnailOriginalValue = dynamicThumbnail.originData,
                            isSubassemblyOriginalValue = isSubassembly.originData,
                            thumbnailOriginalValue = thumbnail.rawData,
                            isSubassemblyValue = isSubassembly.diyGetValue(),
                            thumbnailValue = thumbnail.getValue(),
                            spuAttribute = tab.getComponent('spuRtTypeObject'),
                            bomItem = tab.getComponent('bomItem'),
                            treePanel = tab.ownerCt.getComponent('materialTree') || tab.ownerCt.getComponent('bomTree'),
                            rtType = tab.getComponent('rtTypeObject').getValue(),
                            spuRtType = tab.getComponent('spuRtTypeObject').getValue(),
                            designAttr = tab.getComponent('designAttr').getValue(),
                            isEditSubassembly = isSubassemblyOriginalValue !== !!isSubassemblyValue,
                            isEditThumbnail = thumbnailOriginalValue != thumbnailValue,
                            isEditDynamicThumbnail = !JSObjectValueEqual(dynamicThumbnailValue, dynamicThumbnailOriginalValue);

                        console.log(isEditDynamicThumbnail);
                        if (spuRtType === true) {
                            return;
                        }
                        // var data = baseInfo.getValues(),
                        var data = baseInfo.diyGetValue();
                        data.childItems = bomItem.getValue();
                        data.category = me.data.category;
                        data.clazz = me.data.clazz;
                        Ext.Object.merge(rtType, spuRtType);
                        Ext.Object.merge(data, rtType);
                        Ext.Object.merge(data, designAttr);
                        if (Ext.isEmpty(data.parentId)) {
                            delete data.parentId;
                        } else {
                            data.parentMaterialType = {
                                _id: data.parentId,
                                idReference: 'Material',
                                clazz: 'com.qpp.cgp.domain.bom.MaterialType'
                            }
                        }
                        if (baseInfo.isValid() && spuAttribute.isValid()) {
                            JSSetLoading(true);
                            var resultData = Ext.Object.merge(me.data, data);
                            controller.updateMaterial(resultData, treePanel, me.bomTreeRecord, function () {
                                var url = adminPath + `api/materials/${resultData._id}/smu/sync/component-info`;

                                // 当是否组件被更改 或 预览图被更改时
                                if (isEditSubassembly || isEditThumbnail || isEditDynamicThumbnail) {
                                    controller.asyncEditQuery(url, null, true, function (require, success, response) {
                                        if (success) {
                                            var responseText = Ext.JSON.decode(response.responseText);
                                            if (responseText.success) {
                                                thumbnail.rawData = thumbnailValue;
                                                isSubassembly.originData = !!isSubassemblyValue;
                                                dynamicThumbnail.originData = dynamicThumbnailValue;
                                                console.log(responseText.data);
                                            }
                                        }
                                    }, false)
                                }
                            });
                        } else {
                            var formValidArr = new Ext.util.MixedCollection();
                            formValidArr.add('baseInfo', baseInfo.isValid());
                            //formValidArr.add('rtType', rtTypeForm.isValid());
                            //formValidArr.add('spuRtType', spuRtTypeForm.isValid());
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
                },
                {
                    xtype: 'material_operation_btn',
                    itemId: 'material_operation_btn',
                    recordData: me.bomTreeRecord
                },
                {
                    itemId: 'reset',
                    text: i18n.getKey('刷新'),
                    iconCls: 'icon_reset',
                    handler: function () {
                        location.reload();
                    }
                },
            ]
        });
        me.listeners = {
            tabchange: function (comp, newTab) {
                if (newTab.itemId == 'rtTypeObject' || newTab.itemId == 'spuRtTypeObject') {
                    newTab.getStore().initSortable();
                    newTab.getStore().sort('value', 'DESC');
                }
            }
        };

        var materialId = JSGetQueryString('materialId');
        var isLeaf = JSGetQueryString('isLeaf');
        var parentId = JSGetQueryString('parentId');
        var isOnly = JSGetQueryString('isOnly');
        me.callParent(arguments);
        if (isOnly == 'true') {
            controller.showMaterialInfo(me, materialId, isLeaf, parentId);
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        data.isLeaf = isLeaf;
        if (!me.componentInit) {
            me.addItem(data);
        }
        me.setTitle(i18n.getKey('sell') + i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);
        });

        me.bomTreeRecord = data;
        me.setActive(me.items.items[0]);
        var toolBar = me.getDockedItems('toolbar[dock="top"]')[0];
        toolBar.getComponent('material_operation_btn').refreshData(data);
    },
    addItem: function (data) {
        var me = this;
        var saveButton = me.child("toolbar").getComponent("btnSave");
        saveButton.setDisabled(false);
        var baseInfo = Ext.create('CGP.material.view.information.BaseInfo');
        var bomItem = Ext.create('CGP.material.view.information.BomItem', {
            data: data
        });
        /*var spuRtType = Ext.create('CGP.material.view.information.RtTypeDetail', {
         itemId: 'spuRtType'
         });*/
        var spuRtType = Ext.create('CGP.material.view.information.SpuRtTypeObject');
        var rtType = Ext.create('CGP.material.view.information.RtTypeObject');
        /*
                var viewType = Ext.create('CGP.material.view.information.MtViews');
        */
        var designRtTypeObject = Ext.create('CGP.material.view.information.DesignRtTypeObject');

        me.add([baseInfo, bomItem, rtType, spuRtType/*, viewType*/, designRtTypeObject]);

        me.componentInit = true;
    },
});
