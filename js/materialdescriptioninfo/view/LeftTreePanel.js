/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.view.LeftTreePanel', {
    extend: 'Ext.tree.Panel',
    alias: 'widget.lefttreepanel',
    title: i18n.getKey('material') + i18n.getKey('description') + i18n.getKey('info'),
    width: 450,
    collapsible: true,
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
    selModel: {
        selType: 'rowmodel'
    },
    saveValid: false,
    deselectRecord: false,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.materialdescriptioninfo.controller.Controller'),
            materialId = JSGetQueryString('materialId'),
            bomId = JSGetQueryString('bomId'),
            isMaterial = !bomId, //判断是从产品bom进入还是物料进入
            materialData = controller.queryMaterialData(materialId),
            // 将物料信息解构赋值出来
            {name, clazz, type} = materialData,
            newType = type || controller.getMaterialType(clazz);

        me.store = Ext.create('CGP.material.store.BomTree', {
            root: {
                _id: materialId,
                name: name,
                type: newType,
                leaf: !(materialData.childItems?.length > 0),
                icon: newType === 'MaterialSpu' ? '../material/S.png' : '../material/T.png'
            }
        });

        // 给store上图标
        me.store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (type == 'MaterialType') {
                    item.set('icon', '../material/T.png');
                } else if (type == 'MaterialSpu') {
                    item.set('icon', '../material/S.png');
                } else {
                    item.set('icon', '../material/B.png');
                }
            });
            // 保持你树里面的节点不会重复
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
        ];
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                width: 350,
                dataIndex: 'name',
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
                        return record.get("name") + '<' + id + '>';
                    }
                }
            },
            {
                text: i18n.getKey('type'),
                flex: 1,
                dataIndex: 'type',
                renderer: function (value) {
                    var type;
                    value === 'MaterialSpu' && (type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>')
                    value === 'MaterialType' && (type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>')
                    return type;
                }

            }
        ];
        me.listeners = {
            beforeselect: function (rowModel, record, index) {
                if (me.saveValid) {
                    var infoTab = rowModel.view.ownerCt.ownerCt.getComponent('centerPanel');
                    if (me.deselectRecord) {
                        var textparameterEditForm = infoTab.getComponent('textparameterEditForm'),
                            saveBtn = textparameterEditForm.getDockedItems('toolbar[dock="top"]')[0].getComponent('save'),
                            newValue = textparameterEditForm.getValue(),
                            oldData = textparameterEditForm.initData;
                        if (newValue?.customizeDesc.length || newValue?.description?.expression?.expression) {
                            !newValue?.description?.expression?.expression && delete newValue.description
                        }
                        if (!JSObjectValueEqual(newValue, oldData)) {
                            Ext.dd.DragDropManager.stopDrag();

                            Ext.Msg.confirm('提示', '是否保存已修改内容？', function (selector) {
                                if (selector === 'yes') {
                                    textparameterEditForm.initData = newValue;
                                    saveBtn.handler(saveBtn, null, false);
                                    textparameterEditForm.isJumpPage && rowModel.select(record);
                                }else {
                                    textparameterEditForm.initData = newValue;
                                    rowModel.select(record);
                                }
                            });
                            return false;
                        } else {
                            textparameterEditForm.initData = newValue;
                            return true;
                        }
                    }
                }
            },
            beforedeselect: function (rowModel, record) {
                if (me.saveValid) {
                    var type = record.get('type');
                    if ((type === 'MaterialSpu' || type === 'MaterialType' || record.isRoot())) {
                        me.deselectRecord = record;
                    } else {
                        me.deselectRecord = null;
                    }
                }
            },
            select: function (rowModel, record) {
                var type = record.get('type'),
                    infoTab = rowModel.view.ownerCt.ownerCt.getComponent('centerPanel');
                if (type === 'MaterialSpu' || type === 'MaterialType' || record.isRoot()) {
                    infoTab.removeAll();
                    infoTab.componentInit = false;
                    infoTab.setLoading(true);
                    if (isMaterial) {
                        controller.isMaterialRefreshData(record, infoTab);
                        infoTab.setLoading(false);
                    } else {
                        var data = controller.queryProductDescriptionInfo(bomId);
                        var materialDescription = data?.materialDescription;
                        controller.isProductRefreshData(record, infoTab, materialDescription);
                        infoTab.setLoading(false);
                    }
                } else {
                    infoTab.removeAll();
                    infoTab.componentInit = false;
                }
            },
            itemexpand: function (node) {
                //更改当前节点下的所有子节点的图标
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i],
                        type = curChild.get('type');
                    if (type === 'MaterialType') {
                        curChild.set('icon', '../material/T.png');
                    } else if (type === 'MaterialSpu') {
                        curChild.set('icon', '../material/S.png');
                    } else {
                        curChild.set('icon', '../material/B.png');
                    }
                }
            },
            beforeload: function (sto, operation) {
                var type = operation.node ? operation.node.get('type') : null,
                    parentNode = operation.node.parentNode;
                if (Ext.isEmpty(type) && !operation.node.isRoot()) {
                    var idRealArray = parentNode.get('_id').split('-'),
                        realId = idRealArray[idRealArray.length - 1];
                    sto.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=bomitem&materialId=' + realId;
                    delete sto.proxy.extraParams;
                } else {
                    sto.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=material';
                }
            },
        };
        me.callParent(arguments);
    },
})