Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material', 'CGP.mmaterialprocess.mbom.override.Filter']);
Ext.define("CGP.mmaterialprocess.mbom.view.BomTree", {
    extend: "Ext.tree.Panel",
    mixins: {
        Filter: 'CGP.mmaterialprocess.mbom.override.Filter'
    },
    width: 350,
    collapsible: true,
    region: 'west',
    header: false,
    config: {
        rootVisible: true,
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
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        var name = me.getQueryString('materialName');
        var id = me.getQueryString('materialId');
        var type = me.getQueryString('type');
        var store = Ext.create('CGP.mmaterialprocess.mbom.store.BomTree', {
            root: {
                _id: id,
                name: name,
                type: type,
                icon: type == 'MaterialSpu' ? '../mbom/S.png' : '../mbom/T.png'
            }/*,
             params: {
             type: 'material'
             }*/
        });
        me.store = store;
        //me.store.filter('type', 'MaterialSpu', true, false);
        store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                if (type == 'MaterialType') {
                    item.set('icon', '../mbom/T.png');
                } else if (type == 'MaterialSpu') {
                    item.set('icon', '../mbom/S.png');
                } else {
                    item.set('icon', '../mbom/B.png');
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
                        var bomitemType = record.get('clazz').split('.').pop();
                        return record.get("name") + '(' + i18n.getKey(bomitemType) + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        return record.get("name") + '<' + id + '>';
                    }
                }
            },
            {
                text: i18n.getKey('type'),
                width: 200,
                dataIndex: 'type',
                renderer: function (value) {
                    var type;
                    if (value == 'MaterialSpu') {
                        type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                    } else if (value == 'MaterialType') {
                        type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                    }
                    return type;
                }

            }
        ];
        me.listeners = {
            select: function (rowModel, record) {
                var materialId = record.get('_id');
                var isLeaf = record.get('isLeaf');
                var parentId = record.get('parentId');
                var infoTab = rowModel.view.ownerCt.ownerCt.getComponent('infoTab');
                var treeStore = me.getStore();
                var clazz = record.get('clazz');
                var type = record.get('type');
                if (type == 'MaterialSpu' || type == 'MaterialType' || record.isRoot()) {
                    infoTab.getDockedItems('toolbar[dock="top"]')[0].show();
                    controller.refreshData(record, infoTab, isLeaf, parentId);
                } else {
                    infoTab.removeAll();
                    infoTab.getDockedItems('toolbar[dock="top"]')[0].hide();
                    infoTab.componentInit = false;
                }
            },
            itemcontextmenu: function (view, record, item, index, e, eOpts) {
                var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
                var parentId = record.get('parentId');
                var isLeaf = record.get('isLeaf');
                //controller.itemEventMenu(view, record, e, parentId, isLeaf);
            },
            itemexpand: function (node) {
                if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
                }
                //更改当前节点下的所有子节点的图标
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i];
                    var type = curChild.get('type');
                    var isLeaf = curChild.get('isLeaf');
                    if (type == 'MaterialType') {
                        curChild.set('icon', '../mbom/T.png');
                    } else if (type == 'MaterialSpu') {
                        curChild.set('icon', '../mbom/S.png');
                    } else {
                        curChild.set('icon', '../mbom/B.png');
                    }
                }
            },
            beforeload: function (sto, operation, e) {
                var type = operation.node.get('type');
                var clazz;
                if (operation.node.raw) {
                    clazz = operation.node.raw.clazz;
                }
                var parentNode = operation.node.parentNode;
                if (Ext.isEmpty(type) && !operation.node.isRoot()) {
                    var idRealArray = parentNode.get('_id').split('-');
                    var realId = idRealArray[idRealArray.length - 1];
                    sto.proxy.url = mBomApiPath + 'api/eds/materials/bomTree/{id}/children?type=bomitem&materialId=' + realId;
                    delete sto.proxy.extraParams;
                } else {
                    /*sto.proxy.extraParams = {
                     type: 'material'
                     };*/
                    sto.proxy.url = mBomApiPath + 'api/eds/materials/bomTree/{id}/children?type=material';
                }
            },
            afterrender: function () {
                /*
                 me.expandAll();
                 */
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