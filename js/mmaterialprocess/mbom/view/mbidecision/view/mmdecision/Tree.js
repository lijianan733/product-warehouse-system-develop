Ext.syncRequire([]);
Ext.define("CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.Tree", {
    extend: "Ext.tree.Panel",
    collapsible: true,
    header: false,
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true,
            enableTextSelection: true
        }
    },
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller'),
    autoScroll: true,
    children: null,
    itemId: 'tree',
    selModel: {
        selType: 'rowmodel'
    },
    /**
     *添加新的节点窗口
     * @param treePanel
     * @param treeNodeId
     * @param treeNode
     */
    addNewNode: function (treePanel, treeNodeId, treeNode) {
        //直接在root节点下添加子节点
        var selectTypeWin = Ext.create('Ext.window.Window', {//选择节点类型的窗口
            modal: true,
            constrain: true,
            width: 400,
            height: 150,
            layout: 'fit',
            title: i18n.getKey('选择添加的节点类型'),
            items: [{
                xtype: 'form',
                layout: {
                    type: 'vbox',
                    align: 'center',
                    pack: 'center'

                },
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('type'),
                        name: 'clazz',
                        allowBlank: false,
                        itemId: 'clazz',
                        width: 350,
                        editable: false,
                        displayField: 'display',
                        valueField: 'value',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['display', 'value'],
                            data: [
                                {
                                    display: 'MMNode',
                                    value: 'com.qpp.qris.eds.domain.decisionNode.MMNode'
                                },
                                {
                                    display: 'MMCondition',
                                    value: 'com.qpp.qris.eds.domain.decisionNode.MMCondition'
                                }
                            ]
                        }),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var form = combo.ownerCt;
                                var materialScopeType = form.getComponent('materialScopeType');
                                if (newValue == 'com.qpp.qris.eds.domain.decisionNode.MMNode') {
                                    materialScopeType.show();
                                    materialScopeType.setDisabled(false);
                                } else {
                                    materialScopeType.hide();
                                    materialScopeType.setDisabled(true);
                                }
                            }
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'materialScopeType',
                        itemId: 'materialScopeType',
                        width: 350,
                        editable: false,
                        hidden: true,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('选值方式'),
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', 'value'],
                            data: [
                                {
                                    name: '单选',
                                    value: 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope'
                                },
                                {
                                    name: '多选',
                                    value: 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope'
                                }
                            ]
                        }),
                        displayField: 'name',
                        valueField: 'value',
                        queryMode: 'local'
                    }
                ],
                bbar: [
                    '->',
                    {
                        xtype: 'button',
                        text: i18n.getKey('nextStep'),
                        iconCls: 'icon_next_step',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            if (form.isValid()) {
                                var data = form.getValues();
                                win.close();
                                var nextStepWin = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.view.AddMMdecisionWin', {
                                    treePanel: treePanel,
                                    treeNodeId: treeNodeId,
                                    materialScopeType: data.materialScopeType ? data.materialScopeType : null,
                                    treeNode: treeNode,
                                    clazz: data.clazz
                                });
                                nextStepWin.show();
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            form.ownerCt.close();
                        }
                    }
                ]
            }
            ]
        });
        selectTypeWin.show();
    }
    ,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('material') + i18n.getKey('decision') + i18n.getKey('tree');
        var store = Ext.create('Ext.data.TreeStore', {
            fields: [
                {name: 'name', type: 'string'},
                {name: '_id', type: 'string'},
                {name: 'condition', type: 'object'},
                {name: 'leaf', type: 'boolean'},
                {name: 'clazz', type: 'string'},
                {
                    name: 'decisions', type: 'object', defaultValue: undefined
                },
                {
                    name: 'children', type: 'object', defaultValue: undefined
                }, {
                    name: 'scope', type: 'object'
                }, {
                    name: 'reason', type: 'string'
                }, {
                    name: 'description', type: 'string'
                }
            ],
            nodeParam: '_id',
            root: {
                name: 'root',
                leaf: false,
                /*condition: {
                    "expression" : {
                        "resultType" : "Boolean",
                        "expressionEngine" : "JavaScript",
                        "inputs" : [],
                        "expression" : "function expression(data){return data.a==33}",
                        "clazz" : "com.qpp.cgp.expression.Expression"
                    },
                    "type" : "Boolean",
                    "constraints" : [],
                    "clazz" : "com.qpp.cgp.value.ExpressionValueEx"
                },
                _id: JSGetUUID(),*/
                children: []
            },
            proxy: 'memory'
            /*,
             params: {
             type: 'material'
             }*/
        });
        me.store = store;

        me.columns = [
            {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                width: 350,
                dataIndex: 'description',
                //locked: true,
                renderer: function (value, metadata, record) {
                    //MBOMItem节点的返回数据和其他节点不同，
                    var name = record.get('description') ? record.get('description') : record.get('name');
                    var type = '<font style="color: green;">' + record.get('clazz').split('.').pop() + '</font>';
                    var id = record.get('_id');
                    return name + '(' + type + ')' + '&lt' + id + '&gt';
                }
            }/*,
            {
                text: i18n.getKey('测试分支'),
                xtype: 'componentcolumn',
                width: 180,
                tdCls: 'vertical-middle',
                itemId: 'branch',
                sortable: false,
                renderer: function (value, metadata, record) {
                    var path = record.getPath();

                    metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('histories');
                    return {
                        xtype: 'displayfield',
                        value: '<a href="#" style="color: blue" )>' + i18n.getKey('测试分支') + '</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                var ela = Ext.fly(a);//获取到a元素的element封装对象
                                ela.on("click", function () {
                                    Ext.create("CGP.mmaterialprocess.mbom.view.mbidecision.view.TestDecision", {
                                        nodePath: path,
                                        store: me.store,
                                        selectNode: record
                                    });
                                });
                            }
                        }
                    };

                }
            }*/
        ];
        me.tbar = [
            /*{
                xtype: 'button',
                text: 'test',
                handler: function () {
                    var resultData = me.reconsitutionData(testData);
                    console.log(resultData);
                }
            },
            {
                xtype: 'button',
                text: 'getValue',
                handler: function () {
                    *//*var treeStore = me.getStore();
                     console.log(treeStore.getRootNode().data.children)*//*
                    console.log(me.getValue());
                }
            },*/{
                xtype: 'button',
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (btn) {
                    var treePanel = btn.ownerCt.ownerCt;
                    me.addNewNode(treePanel, me.getRootNode().getId(), me.getRootNode());
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('delete'),
                iconCls: 'icon_delete',
                handler: function (btn) {
                    var treePanel = btn.ownerCt.ownerCt;
                    var selectedRecordArray = treePanel.getSelectionModel().getSelection();
                    if (selectedRecordArray.length > 0) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (select) {
                            if (select == 'yes') {
                                selectedRecordArray[0].remove(selectedRecordArray[0], selectedRecordArray[0]);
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
        me.listeners = {
            select: function (rowModel, treeNode, index, eOpts) {
                var centerPanel = rowModel.view.ownerCt.ownerCt.getComponent('centerTabPanel');
                var clazz = treeNode.get('clazz');
                /* //centerPanel.mask.hide();
                 //只有MBICondition，和MBINode为单独的实体类，即有单独的数据，MBOMItem不是单独的数据，它包含在MBICondition，和MBINode中
                 if (clazz == 'com.qpp.qris.eds.domain.mbi.MBICondition' || clazz == 'com.qpp.qris.eds.domain.mbi.MBINode') {
                     CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypeModel.load(treeNode.getId(), {
                         scope: this,
                         failure: function (record, operation) {
                         },
                         success: function (record, operation) {
                             centerPanel.record = record;
                             centerPanel.treeNode = treeNode;
                             Ext.isEmpty(record.get('scopes')) ? record.set('scopes', []) : null;
                             Ext.isEmpty(record.get('decisions')) ? record.set('decisions', []) : null;
                             centerPanel.refreshData(record.getData(),treeNode);
                         },
                         callback: function (record, operation) {
                         }
                     });
                     //centerPanel.refreshData(record.getData());
                 } else {
                     centerPanel.refreshData(treeNode.getData(),treeNode);
                 }*/
                centerPanel.refreshData(treeNode.getData(), treeNode);
            },
            itemcontextmenu: function (view, record, item, index, e, eOpts) {
                var treePanel = view.ownerCt;
                var centerPanel = treePanel.ownerCt.getComponent('centerTabPanel');
                var parentId = record.get('parentId');
                var isLeaf = record.get('isLeaf');
                treePanel.showContextmenu(view, record, item, index, e, eOpts);
            }
        };
        me.callParent(arguments);

    }
    ,
    reconsitutionData: function (list) {
        var resultData = [];

        function reconsitutionArray(data) {
            Ext.Array.each(data, function (item) {
                //item._id = JSGetUUID();
                if (item.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMNode') {
                    item.icon = '../mbom/icon/D.png';
                } else {
                    item.icon = '../mbom/icon/D.png';
                }
                if (!Ext.isEmpty(item.decisions)) {
                    item.children = item.decisions;
                    item.leaf = false;
                    reconsitutionArray(item.decisions);
                } else {
                    /*if (!Ext.isEmpty(item.scope)) {
                        var scopeChild = Ext.Object.merge({
                            leaf: true,
                            _id: JSGetUUID()
                        }, item.scope);
                        item.children = [
                            scopeChild
                        ];
                        item.leaf = false;
                    } else {
                        item.leaf = true;
                    }*/
                    item.leaf = true;

                }
            })
        }

        reconsitutionArray(list);
        return list;
    }
    ,
    getValue: function () {
        var me = this;
        var resultData = [];
        var rootNodes = me.getStore().getRootNode().childNodes;
        console.log(resultData);

        function reconsitutionResultArray(data, list) {
            Ext.Array.each(data, function (item) {
                var child = {
                    condition: item.data.condition,
                    description: item.data.description,
                    reason: item.data.reason,
                    clazz: item.data.clazz,
                    _id: item.data._id
                };
                list.push(child);
                if (item.data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMCondition') {
                    child.decisions = [];
                    if (!Ext.isEmpty(item.childNodes)) {
                        reconsitutionResultArray(item.childNodes, child.decisions);
                    }

                } else if (item.data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MMNode') {
                    child.scope = item.data.scope;
                }
            })
        }

        reconsitutionResultArray(rootNodes, resultData);
        return resultData;
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var rootNode = {
            name: 'root',
            leaf: false,
            children: me.reconsitutionData(data.materialScope.scopes)
        };
        me.getStore().setRootNode(rootNode);
        //me.setActive(me.items.items[0]);

    }
    ,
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
        var canAddMBINode = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MMCondition');
        var canAddMBICondition = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MMCondition');
        var canAddMBOMItem = (clazz == 'com.qpp.qris.eds.domain.decisionNode.MMCondition' || clazz == 'com.qpp.qris.eds.domain.decisionNode.MMNode');
        var menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: i18n.getKey('add') + i18n.getKey('MMNode'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBINode,
                    handler: function () {
                        var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.view.SelectNoDecisionMaterialScopeType', {
                            treePanel: treePanel,
                            treeNodeId: record.getId(),
                            treeNode: record,
                            clazz: 'com.qpp.qris.eds.domain.decisionNode.MMNode'
                        });
                        win.show();
                    }
                },
                {
                    text: i18n.getKey('add') + i18n.getKey('MMCondition'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !canAddMBICondition,
                    handler: function () {
                        var win = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.mmdecision.view.AddMMdecisionWin', {
                            treePanel: treePanel,
                            treeNodeId: record.getId(),
                            materialScopeType: '',
                            treeNode: record,
                            clazz: 'com.qpp.qris.eds.domain.decisionNode.MMCondition'
                        });
                        win.show();
                    }
                },
                {
                    text: i18n.getKey('delete') + i18n.getKey('node'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !ifLeaf,
                    handler: function () {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (select) {
                            if (select == 'yes') {
                                record.remove(record, record);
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
    }
})
;
