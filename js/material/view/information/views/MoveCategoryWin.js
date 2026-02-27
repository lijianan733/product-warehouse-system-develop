Ext.define('CGP.material.view.information.views.MoveCategoryWin', {
    extend: 'Ext.window.Window',
    layout: 'fit',
    itemId: 'moveToCategoryTree',
    modal: true,
    constrain: true,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('check') + i18n.getKey('catalog');
        var controller = Ext.create('CGP.material.controller.Controller');
        var store = Ext.create('CGP.material.store.MaterialCategory', {
            autoSync: false,
            root: {
                _id: 'root',
                name: '最外层',
                icon: path + '/ClientLibs/extjs/resources/themes/images/ux/category.png'
            },
        });
        me.items = [Ext.create('Ext.tree.Panel', {
            width: 450,
            height: 600,
            rootVisible: true,
            selModel: {
                selType: 'rowmodel'
            },
            header: false,
            autoScroll: true,
            store: store,
            columns: [
                {
                    xtype: 'treecolumn',
                    text: i18n.getKey('name'),
                    flex: 3,
                    dataIndex: 'name',
                    //locked: true,
                    renderer: function (value, metadata, record) {
                        return record.get("name");
                    }
                }
            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: store
            },
        })];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function () {
                    var treePanel = me.down('treepanel');
                    var targetNodeId = treePanel.getSelectionModel().getSelection()[0].getId();
                    if (targetNodeId) {
                        var moveNode = me.tree.getSelectionModel().getSelection()[0];
                        controller.moveCategory(targetNodeId, me.tree, moveNode, me);
                    }
                }
            }
        };
        me.callParent(arguments);
        store.on('load', function (store, node, records) {
            var moveTreePanel = me.down('treepanel');
            var selected = me.tree.getSelectionModel().getSelection()[0];
            var categoryId = selected.getId();
            var needMovedNode = moveTreePanel.getStore().getNodeById(categoryId);
            Ext.Array.each(records, function (item) {
                item.set('icon', path + '/ClientLibs/extjs/resources/themes/images/ux/category.png');
            });
            node.removeChild(needMovedNode);
            /*            if (needMovedNode) {
                            //如果它的父节点只有一个子节点 也不显示
                            var parentNode = needMovedNode.parentNode;
                            if (parentNode.childNodes.length == 1) {
                                needMovedNode = needMovedNode.parentNode;

                            }
                            needMovedNode.remove();

                            me.on('hide', function () {
                                    parentNode.insertChild(0, needMovedNode);
                                },
                                me, {
                                    single: true
                                });

                        }*/

        });
    }
});