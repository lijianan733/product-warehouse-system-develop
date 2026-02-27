/**
 * Created by nan on 2019/7/4.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.information.views.copymmt.CopyMMTWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    mmtId: null,
    title: i18n.getKey('选择需要复制的路径'),
    mmtName: null,
    materialGrid: null,
    initComponent: function () {
        var me = this;
        var mmtId = me.mmtId;
        var icon = {
            bomItem: '../mbom/icon/B.png',
            MaterialType: '../mbom/icon/M1.png',
            MaterialSpu: '../mbom/icon/M1.png',
            mbiCondition: '../mbom/icon/D.png',
            mbiNode: '../mbom/icon/D.png',
            mmCondition: '../mbom/icon/D.png',
            mmNode: '../mbom/icon/D.png'
        };
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        var materialId = mmtId;
        var store = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + mmtId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: mmtId,
                name: me.mmtName + '<front style="color: green">(MMType)</front>',
                checked: false,
                type: 'MaterialType',
                icon: '../mbom/icon/M1.png',
                clazz: 'com.qpp.qris.eds.domain.material.MMType'
            }
        });
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                item.set('icon', icon[nodeType[item.get('clazz')]]);
            });
            var noShowRecordIndex = [];
            for (var i = 0; i < records.length; i++) {
                var item = records[i];
                if ('root' != item.data._id) {
                    if (item.raw.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                        item.set('checked', false);
                    }
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.commit();
                }
            }
        });
        me.items = [
            {
                xtype: 'treepanel',
                name: 'bomItem',
                store: store,
                width: 800,
                height: 700,
                autoScroll: true,
                selectChildren: false,
                canSelectFolders: true,
                multiselect: false,
                allowDeselect: true,
                checkedNodes: [],//checked的节点
                selectPath: [],//路径数据
                viewConfig: {
                    enableTextSelection: true
                },
                bbar: [
                    '->', {
                        xtype: 'button',
                        text: i18n.getKey('confirm'),
                        iconCls: 'icon_agree',
                        handler: function (btn) {
                            var treePanel = btn.ownerCt.ownerCt;
                            if (treePanel.selectPath.length == 0) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请选择一MMT路径'));
                                return;
                            }
                            treePanel.el.mask();
                            treePanel.selectPath = treePanel.selectPath.slice(1, treePanel.selectPath.length);
                            var bomPath = treePanel.selectPath.toString().replace(/,/g, '/');
                            Ext.Ajax.request({
                                url: mBomApiPath + 'api/eds/materials/' + mmtId + '/copy?path=' + bomPath,
                                method: 'POST',
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                success: function (response) {
                                    treePanel.el.unmask();
                                    var copyMMTWindow = treePanel.ownerCt;
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        var newMaterial = responseMessage.data;
                                        var id = responseMessage.data._id;
                                       /* var isLeaf = false;
                                        var parentId = copyMMTWindow.materialGrid.data.parentId;*/
                                        Ext.Msg.confirm(i18n.getKey('prompt'),
                                            i18n.getKey('copy') + i18n.getKey('success') + ',' + i18n.getKey('是否查看新生成的MMT?'),
                                            function (select) {
                                                if (select == 'yes') {
                                                    if (newMaterial['state'] == 'Ineffective') {
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + id + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                            refresh: true
                                                        });
                                                    } else {
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + id + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                                            refresh: true
                                                        });
                                                    }

                                                }
                                                copyMMTWindow.close();
                                            });
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    treePanel.el.unmask();
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });
                        }
                    }, {
                        xtype: 'button',
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            win.close();
                        }
                    }
                ],
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('展开子节点'),
                        iconCls: 'icon_expand',
                        itemId: 'expandNext',
                        count: 0,//展开的次数
                        expandableNode: [],//一个可展开的节点的数组
                        handler: function (btn) {
                            var treePanel = btn.ownerCt.ownerCt;
                            if (btn.count == 0) {
                                var rootNode = treePanel.getRootNode();
                                rootNode.expand();
                                rootNode.eachChild(function (item) {
                                    if (item.isLeaf() == true) {
                                    } else {
                                        item.expand();
                                        btn.expandableNode.push(item);
                                    }
                                })
                                btn.count++;
                            } else {
                                var expandableNode = [];
                                for (var i = 0; i < btn.expandableNode.length; i++) {
                                    var itemNode = btn.expandableNode[i];
                                    itemNode.eachChild(function (item) {
                                        if (item.isLeaf() == true) {
                                        } else {
                                            item.expand();
                                            expandableNode.push(item);
                                        }
                                    })
                                }
                                btn.expandableNode = expandableNode;
                                btn.count++;
                            }

                        }
                    },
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
                                btn.ownerCt.getComponent('expandNext').count = 0;
                                btn.setText(i18n.getKey('expandAll'));
                                btn.setIconCls('icon_expandAll');
                            }
                            btn.count++;
                        }
                    }
                ],
                columns: [
                    {
                        xtype: 'treecolumn',
                        text: i18n.getKey('name'),
                        width: '100%',
                        dataIndex: 'displayName',
                        //locked: true,
                        renderer: function (value, metadata, record) {
                            var id = record.get('_id').split('-').pop();
                            if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                                var bomitemType = record.get('clazz').split('.').pop();
                                return record.get("name") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                            } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                                return record.get("name") + '<' + id + '>';
                            }
                        }
                    }
                ],
                listeners: {
                    beforeselect: function (selModel, record) {
                        if (record.raw.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                            return true;
                        } else {
                            return false;
                        }
                    },
                    deselect: function (selModel, record) {
                        var treePanel = selModel.view.ownerCt;
                        if (treePanel.checkedNodes.length > 1) {
                            var lastCheckNodeId = treePanel.checkedNodes[treePanel.checkedNodes.length - 2].get('id');
                            var lastCheckNodeIndex = treePanel.selectPath.lastIndexOf(lastCheckNodeId);
                            treePanel.selectPath = treePanel.selectPath.slice(0, lastCheckNodeIndex + 1);
                        } else {
                            treePanel.selectPath = [];
                            treePanel.checkedNodes = [];
                        }

                    },
                    select: function (selModel, record, row) {
                        var treePanel = selModel.view.ownerCt;
                        treePanel.selectPath = [];
                        for (var i = 0; i < treePanel.checkedNodes.length; i++) {
                            var item = treePanel.checkedNodes[i];
                            item.set('checked', false);
                        }
                        treePanel.checkedNodes = [];
                        var checkNode = function (node) {
                            if (node.isRoot()) {
                                node.set('checked', true);
                                treePanel.checkedNodes.push(node);
                                treePanel.selectPath.push(node.get('id'));
                            } else {
                                if (node.raw.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                                    node.set('checked', true);
                                    checkNode(node.parentNode);
                                    treePanel.checkedNodes.push(node);
                                    treePanel.selectPath.push(node.get('id'));
                                } else {
                                    checkNode(node.parentNode);
                                    treePanel.selectPath.push(node.get('id'));
                                }

                            }
                        };
                        if (record.isRoot()) {
                            record.set('checked', true);
                            treePanel.checkedNodes.push(record);
                            treePanel.selectPath.push(record.get('id'));
                        } else {
                            checkNode(record.parentNode);
                            treePanel.checkedNodes.push(record);
                            treePanel.selectPath.push(record.get('id'));
                            record.set('checked', true);
                        }
                    },
                    itemexpand: function (node) {
                        if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                            //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
                        }
                        //更改当前节点下的所有子节点的图标
                        for (var i = 0, len = node.childNodes.length; i < len; i++) {
                            var curChild = node.childNodes[i];
                            var type = curChild.get('clazz');
                            curChild.set('icon', icon[nodeType[type]]);
                        }
                    },
                    beforeload: function (sto, operation, e) {
                        var currentNode = operation.node;
                        var clazz;
                        if (operation.node.raw) {
                            clazz = operation.node.raw.clazz;
                        }
                        var parentNode = operation.node.parentNode;
                        if (!operation.node.isRoot()) {
                            var idRealArray = currentNode.get('_id').split('-');
                            var path = idRealArray.slice(1).join('/');
                            sto.proxy.url = mBomApiPath + 'api/eds/materials/' + materialId + '/competedTree/children?parentPath=' + path;
                            delete sto.proxy.extraParams;
                        }
                    }
                }
            }
        ];
        me.callParent();
    }
})
