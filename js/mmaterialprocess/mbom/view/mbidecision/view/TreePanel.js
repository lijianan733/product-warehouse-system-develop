/**
 * Created by nan on 2019/3/21.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.TreePanel', {
    extend: 'Ext.tree.Panel',
    header: false,
    region: 'west',
    collapsible: false,
    useArrows: true,
    autoScroll: true,
    selModel: {
        selType: 'rowmodel',
        allowDeselect: true//再次点击取消
    },
    viewConfig: {
        enableTextSelection: true,
        stripeRows: true
    },
    itemId: 'treePanel',
    rootVisible: false,
    centerPanel: null,
    mask: null,
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller'),

    /**
     * 显示右键菜单
     * @param view
     * @param record
     * @param item
     * @param index
     * @param e
     * @param eOpts
     */
    showContextmenu: function (view, record, item, index, e, eOpts) {
        var me = this;
        var treePanel = me;
        var ifLeaf = record.get('leaf');
        var clazz = record.get('clazz');
        e.stopEvent();
        var canAddMBINode = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition');
        var canAddMBICondition = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition');
        var canAddMBOMItem = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition' || clazz == 'com.qpp.qris.eds.domain.decisionNode.MBINode');
        var menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: i18n.getKey('add') + i18n.getKey('MBINode'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBINode,
                    handler: function () {
                        var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.AddNewNodeWindow', {
                            treePanel: treePanel,
                            treeNodeId: record.getId(),
                            treeNode: record,
                            clazz: 'com.qpp.qris.eds.domain.decisionNode.MBINode'
                        });
                        win.show();
                    }
                },
                {
                    text: i18n.getKey('add') + i18n.getKey('MBICondition'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBICondition,
                    handler: function () {
                        var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.AddNewNodeWindow', {
                            treePanel: treePanel,
                            treeNodeId: record.getId(),
                            treeNode: record,
                            clazz: 'com.qpp.qris.eds.domain.decisionNode.MBICondition'
                        });
                        win.show();
                    }
                },
                {
                    text: i18n.getKey('add') + i18n.getKey('MBOMItem'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBOMItem,
                    handler: function () {
                        me.controller.selectBomItemType(view.getStore(), null, 'add', treePanel, record);
                    }
                },
                {
                    text: i18n.getKey('delete') + i18n.getKey('node'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !ifLeaf,
                    handler: function () {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (select) {
                            if (select == 'yes') {
                                me.controller.deleteTreeNode(treePanel, record.getId(), record.parentNode.getId(), record.parentNode, record);
                            }
                        })
                    }
                }, {
                    text: i18n.getKey('test') + i18n.getKey('decision') + i18n.getKey('tree'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBOMItem,
                    handler: function () {
                        var path = record.getPath();
                        var store = me.getStore();
                        me.controller.testDecision(store, record)
                    }
                }
            ]
        });
        menu.showAt(e.getXY());
    },
    listeners: {
        select: function (rowModel, treeNode, index, eOpts) {
            //只有MBICondition，和MBINode为单独的实体类，即有单独的数据，MBOMItem不是单独的数据，它包含在MBICondition，和MBINode中
            var centerPanel = rowModel.view.ownerCt.ownerCt.getComponent('centerTabPanel');
            var treePanel = rowModel.view.ownerCt;
            var clazz = treeNode.get('clazz');
            var path = treeNode.getPath().split('/' + treePanel.materialId + '/')[1];
            centerPanel.mask.hide();
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/materials/' + treePanel.materialId + '/mbiDecision?path=' + path,
                method: 'GET',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypeModel(responseMessage.data);
                        centerPanel.record = record;
                        centerPanel.treeNode = treeNode;
                        Ext.isEmpty(record.get('scopes')) ? record.set('scopes', []) : null;
                        Ext.isEmpty(record.get('decisions')) ? record.set('decisions', []) : null;
                        if (clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition' || clazz == 'com.qpp.qris.eds.domain.decisionNode.MBINode') {
                            centerPanel.refreshData(record.getData(), treeNode);
                        } else {
                            centerPanel.refreshData(record.getData(), treeNode);
                        }
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });
        },
        itemcontextmenu: function (view, record, item, index, e, eOpts) {
            var treePanel = view.ownerCt;
            treePanel.showContextmenu(view, record, item, index, e, eOpts);
        }
    },
    constructor: function (config) {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.store.MMTypeTreeStore', {
            //该store中的root参数不变，一直都是物料，
            // 通过path查找节点，path为空时就说查询该物料的children,
            // 以路径为查询节点的依据
            root: {
                _id: config.materialId,
                name: ''
            },
            materialId: config.materialId,
            params: {},
            listeners: {
                beforeload: function (store, operation) {
                    console.log(operation.node);
                    operation.materialId = store.materialId;
                    if (operation.node.getId() == config.materialId) {

                    } else {
                        var path = operation.node.getPath().split('/' + config.materialId + '/')[1];
                        operation.params = {
                            parentPath: path
                        }
                    }
                },
                load: function (store, node, records) {
                    Ext.Array.each(records, function (item) {
                        if (item.get('clazz') == 'com.qpp.qris.eds.domain.decisionNode.MBICondition') {
                            item.set('icon', '../mbom/icon/D.png');
                        } else if (item.get('clazz') == 'com.qpp.qris.eds.domain.decisionNode.MBINode') {
                            item.set('icon', '../mbom/icon/D.png');
                        } else {
                            item.set('icon', '../mbom/icon/B.png');
                        }

                    });
                }
            }
        }),
        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                dataIndex: '_id',
                flex: 2,
                renderer: function (value, me, record) {
                    //MBOMItem节点的返回数据和其他节点不同，
                    var name = record.get('description') ? record.get('description') : record.get('name');
                    var type = '<font style="color: green;">' + record.get('type') + '</font>';
                    return name + '(' + type + ')' + '<' + value + '>';
                }
            }/*,
            {
                text: i18n.getKey('type'),
                dataIndex: 'type',
                flex: 1,
                renderer: function (value, me, record) {
                    return '<div style="color: green;">' + value + '</div>'
                }
            }*/
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (btn) {
                    var treePanel = btn.ownerCt.ownerCt;
                    var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.AddNewNodeWindow', {
                        treePanel: treePanel,
                        treeNode: treePanel.getRootNode(),
                        treeNodeId: treePanel.getRootNode().getId(),
                        isRoot: true
                    });
                    win.show();
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('delete'),
                iconCls: 'icon_delete',
                handler: function (btn) {
                    var treePanel = btn.ownerCt.ownerCt;
                    var selectedRecordArray = treePanel.getSelectionModel().getSelection();
                    if (selectedRecordArray.length > 0) {
                        if (selectedRecordArray[0].childNodes.length > 0) {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('不可删除非子叶节点'));
                            return;
                        }
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (select) {
                            if (select == 'yes') {
                                me.controller.deleteTreeNode(treePanel, selectedRecordArray[0].getId(), selectedRecordArray[0].parentNode.getId(), selectedRecordArray[0].parentNode, selectedRecordArray[0]);
                            }
                        })
                    }
                }
            }, {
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
        me.callParent([config]);
    },
    initComponent: function () {
        var me = this;
        me.callParent();
        me.mask = new Ext.LoadMask(me, {msg: false, useMsg: false});
    }
});
