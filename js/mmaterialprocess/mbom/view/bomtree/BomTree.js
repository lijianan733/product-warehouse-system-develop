Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material', 'CGP.mmaterialprocess.mbom.override.Filter']);
Ext.define("CGP.mmaterialprocess.mbom.view.bomtree.BomTree", {
    extend: "Ext.tree.Panel",
    mixins: {
        Filter: 'CGP.mmaterialprocess.mbom.override.Filter'
    },
    width: 350,
    collapsible: true,
    region: 'west',
    header: false,
    config: {
        //rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true
        }
    },
    autoScroll: true,
    children: null,
    itemId: 'bomTree',
    selModel: {
        selType: 'rowmodel'
    },

    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.controller.Controller');
        var mainController = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        var name = me.getQueryString('materialName');
        var materialId = me.getQueryString('materialId');
        var clazz = me.getQueryString('type');
        var state = me.getQueryString('state');
        console.log(state);
        var type = null;
        if (clazz == 'com.qpp.qris.eds.domain.material.MMType') {
            type = 'MaterialType';
        } else if (clazz == 'com.qpp.qris.eds.domain.material.MMU') {
            type = 'MaterialSpu';
        }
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
        var icon = {
            bomItem: '../mbom/icon/B.png',
            MaterialType: '../mbom/icon/M1.png',
            MaterialSpu: '../mbom/icon/M1.png',
            mbiCondition: '../mbom/icon/D.png',
            mbiNode: '../mbom/icon/D.png',
            mmCondition: '../mbom/icon/D.png',
            mmNode: '../mbom/icon/D.png'
        };
        console.log(type);
        var store = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + materialId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: materialId,
                name: name,
                type: type,
                state: state,
                icon: icon[type]
            }/*,
             params: {
             type: 'material'
             }*/
        });
        me.store = store;
        //me.store.filter('type', 'MaterialSpu', true, false);
        store.on('load', function (store, parentNode, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (Ext.isEmpty(item.get('state'))) {//如果没有该字段，证明是非MM节点，其状态以其父mm节点为准
                    item.set('state', parentNode.get('state'));
                }
                item.set('icon', icon[nodeType[item.get('clazz')]]);
                /*if (type == 'MaterialType') {
                 item.set('icon', '../mbom/T.png');
                 } else if (type == 'MaterialSpu') {
                 item.set('icon', '../mbom/S.png');
                 } else {
                 item.set('icon', '../mbom/B.png');
                 }*/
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
                text: i18n.getKey('查看物料结构图'),
                iconCls: 'icon_check',
                handler: function (btn) {
                    var url = mBomApiPath + 'api/eds/material/graphviz/' + materialId;
                    var title = '生产物料(' + materialId + ')的BOM结构图';
                    JSCheckBOMSVG(url, title);
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_refresh',
                handler: function (btn) {
                    var treePanel = btn.ownerCt.ownerCt;
                    var rootNode = treePanel.getRootNode();
                    treePanel.store.load({
                        node: rootNode,
                        callback: function (records) {
                            //
                        }
                    });
                }
            }
        ];
        me.columns = [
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
                        return (record.get("name") || record.get('description')) + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        return (record.get("name") || record.get('description')) + '<' + id + '>';
                    }
                }
            }
        ];
        me.listeners = {
            select: function (rowModel, record) {
                var parentId = record.get('parentId');
                var viewPort = me.ownerCt;
                var idRealArray = record.get('_id').split('-');
                var nodePath = idRealArray.slice(1).join('/');
                var treeStore = me.getStore();
                var clazz = record.get('clazz');
                var type = record.get('type');
                var state = record.get('state');
                console.log(state);
                var infoTabReadOnly = viewPort.getComponent('infoTabReadOnly');
                var centerPanel = viewPort.getComponent('centerPanel');
                if (record.data.root) {
                    if (record.get('state') == 'Ineffective') {//未使用,
                        centerPanel.show();
                        infoTabReadOnly.hide();
                        mainController.refreshData(record, centerPanel, false, parentId);
                    } else {
                        infoTabReadOnly.show();
                        centerPanel.hide();
                        mainController.refreshData(record, infoTabReadOnly, false, parentId);
                    }
                } else {
                    if (record.get('state') == 'Ineffective') {//未使用,
                        centerPanel.show();
                        infoTabReadOnly.hide();
                        controller.refreshData(nodePath, materialId, centerPanel, record, nodeType[clazz]);
                    } else {
                        centerPanel.hide();
                        infoTabReadOnly.show();
                        controller.refreshData(nodePath, materialId, infoTabReadOnly, record, nodeType[clazz]);
                    }
                }
                /*if (type == 'MaterialSpu' || type == 'MaterialType' || record.isRoot()) {
                    infoTab.getDockedItems('toolbar[dock="top"]')[0].show();
                    controller.refreshData(record, infoTab, isLeaf, parentId);
                } else {
                    infoTab.removeAll();
                    infoTab.getDockedItems('toolbar[dock="top"]')[0].hide();
                    infoTab.componentInit = false;
                }*/
            }
            ,
            /*itemcontextmenu: function (view, record, item, index, e, eOpts) {
                var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
                var parentId = record.get('parentId');
                var isLeaf = record.get('isLeaf');
                //controller.itemEventMenu(view, record, e, parentId, isLeaf);
            },*/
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
            }
            ,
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
            },
            load: function (sto, operation, e) {
                sto.proxy.url = mBomApiPath + 'api/eds/materials/' + materialId + '/competedTree/children';
            }

        };
        me.callParent(arguments);

    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});
