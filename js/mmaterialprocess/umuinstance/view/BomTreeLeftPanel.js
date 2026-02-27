/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.view.BomTreeLeftPanel', {
    extend: "Ext.tree.Panel",
    width: 350,
    collapsible: true,
    region: 'west',
    header: false,
    config: {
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
        var UMUInstanceId = JSGetQueryString('UMUInstanceId');
        var UMUName = JSGetQueryString('name');
        var clazz = JSGetQueryString('clazz');
        var controller = Ext.create('CGP.mmaterialprocess.umuinstance.controller.Controller');
        var icon = {
            'com.qpp.qris.prepss.domain.material.UMUInstance': '../mbom/icon/M1.png',
            'com.qpp.qris.prepss.domain.material.UICompleteBomItem': '../mbom/icon/B.png',
        };
        var store = Ext.create('CGP.mmaterialprocess.umuinstance.store.BomTreeStore', {
            proxy: {
                type: 'treerest',
                url: preApiPath + 'api/prepss/manager/umuInstances/' + UMUInstanceId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: UMUInstanceId,
                name: UMUName,
                type: clazz,
                icon: icon[clazz]
            }
        });
        me.store = store;
        store.on('load', function (store, parentNode, records) {
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.set('icon', icon[item.data.clazz]);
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
            },{
            xtype: 'button',
                text: i18n.getKey('查看结构图'),
                iconCls: 'icon_query',
                handler: function () {
                    controller.checkUMUIstanceSchema(me.ownerCt,UMUInstanceId);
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
                        return record.get("name") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        return record.get("name") + '<' + id + '>';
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
                var centerPanel = viewPort.getComponent('centerPanel');
                var centerPanelTab = centerPanel.getComponent('tabPanel');
                var detailData = controller.competedTreeData(UMUInstanceId, nodePath);
                centerPanelTab.show();
                centerPanelTab.setValue(detailData);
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
                    sto.proxy.url = preApiPath + 'api/prepss/manager/umuInstances/' + UMUInstanceId + '/competedTree/children?parentPath=' + path;
                    delete sto.proxy.extraParams;
                }
            }
        };
        me.callParent(arguments);

    }
})
