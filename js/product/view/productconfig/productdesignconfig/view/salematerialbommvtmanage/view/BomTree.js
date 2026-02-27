Ext.syncRequire(['CGP.material.model.Material', 'CGP.material.override.Filter']);
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.salematerialbommvtmanage.view.BomTree", {
    extend: "Ext.tree.Panel",
    mixins: {
        Filter: 'CGP.material.override.Filter'
    },
    width: 360,
    collapsible: true,
    region: 'west',
    header: false,
    config: {
        rootVisible: true,
        useArrows: true,
        viewConfig: {
            markDirty: false,
            enableTextSelection: true,
            stripeRows: true
        }
    },
    autoScroll: true,
    children: null,
    itemId: 'bomTree',
    selModel: {
        selType: 'rowmodel'
    },
    mvtType: 'PMVT',//’MMVT‘,'SMVT','PMVT'管理的mvt类型
    productConfigDesignId: null,
    initComponent: function () {
        var me = this;
        var name = me.materialName;
        var materialId = me.materialId;
        var type = me.materialType;
        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.salematerialbommvtmanage.store.BomTree', {
            params: {
                productConfigDesignId: me.productConfigDesignId
            },
            root: {
                _id: materialId,
                name: name,
                type: type,
                icon: type == 'MaterialSpu' ? path + 'ClientLibs/extjs/resources/themes/images/ux/S.png' : path + 'ClientLibs/extjs/resources/themes/images/ux/T.png'
            }
        });
        me.store = store;
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (type == 'MaterialType') {
                    item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/T.png');
                } else if (type == 'MaterialSpu') {
                    item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/S.png');
                } else {
                    item.set('icon', path + 'ClientLibs/extjs/resources/themes/images/ux/B.png');
                }
            });
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.commit();
                }
            });
        });
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('expandAll'),
                iconCls: 'icon_expandAll',
                count: 0,
                handler: function (btn) {
                    var treepanel = btn.ownerCt.ownerCt;
                    if (btn.count % 2 == 0) {
                        treepanel.expandAll();
                        btn.setText(i18n.getKey('collapseAll'));
                        btn.setIconCls('icon_collapseAll');

                    } else {
                        treepanel.collapseAll();
                        btn.setText(i18n.getKey('expandAll'));
                        btn.setIconCls('icon_expandAll');
                    }
                    btn.count++;
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('查看结构图'),
                iconCls: 'icon_check',
                handler: function (btn) {
                    var url = adminPath + 'api/productMaterialViewTypeDiagrams/' + me.productConfigDesignId;
                    var title = '物料结构图(designId:' + me.productConfigDesignId + ')';
                    JSCheckBOMSVG(url, title);
                }
            }
        ];
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                width: 350,
                dataIndex: 'name',
                //locked: true,
                renderer: function (value, metadata, record) {
                    var id = record.get('_id').split('-').pop();
                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                        if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                            return record.get("name") + '(' + i18n.getKey('FixedBOMItem') + ')' + '<' + id + '>';
                        } else if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem') {
                            return record.get("name") + '(' + i18n.getKey('OptionalBomItem') + ')' + '<' + id + '>';
                        } else if (record.get('clazz') == 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem') {
                            return record.get("name") + '(' + i18n.getKey('UnassignBOMItem') + ')' + '<' + id + '>';
                        }
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        var icon = '';
                        if (me.mvtType == 'PMVT' && record.get('isContainProductMaterialViewType')) {
                            icon += ' <img  style="width: 16px;height: 16px;vertical-align: middle;" src=' + path + 'ClientLibs/extjs/resources/themes/images/shared/32_32/accept.png>';
                        } else if (me.mvtType == 'MMVT' && record.get('isContainMaterialViewType')) {
                            icon += ' <img  style="width: 16px;height: 16px;vertical-align: middle;" src=' + path + 'ClientLibs/extjs/resources/themes/images/shared/32_32/accept.png>';
                        } else {
                            icon += ' <img  style="width: 16px;height: 16px;vertical-align: middle;" src=' + path + 'ClientLibs/extjs/resources/themes/images/shared/32_32/cog_add.png>';
                        }

                        return record.get("name") + '<' + id + '>' + icon;
                    }
                }
            }
        ];
        me.listeners = {
            select: function (rowModel, record) {
                var infoTab = rowModel.view.ownerCt.ownerCt.getComponent('infoTab');
                var type = record.get('type');
                if (type == 'MaterialSpu' || type == 'MaterialType' || record.isRoot()) {
                    infoTab.refreshData(record);
                } else {
                    infoTab.removeAll();
                    infoTab.componentInit = false;
                }
            },
            beforeload: function (sto, operation, e) {
                var type = operation.node ? operation.node.get('type') : null;
                var parentNode = operation.node.parentNode;
                if (Ext.isEmpty(type) && !operation.node.isRoot()) {
                    var idRealArray = parentNode.get('_id').split('-');
                    var realId = idRealArray[idRealArray.length - 1];
                    sto.proxy.url = adminPath + 'api/productConfigDesigns/' + me.productConfigDesignId + '/bomTree/{id}/children?type=bomitem&materialId=' + realId;
                    delete sto.proxy.extraParams;
                } else {
                    sto.proxy.url = adminPath + 'api/productConfigDesigns/' + me.productConfigDesignId + '/bomTree/{id}/children?type=material';
                }
            },
        };
        me.callParent(arguments);
    },
});
