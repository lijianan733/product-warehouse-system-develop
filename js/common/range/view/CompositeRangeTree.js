/**
 * @Description:
 * @author nan
 * @date 2024/10/24
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.CompositeRangeCreateWin',
    'CGP.common.range.view.SimpleRangeFieldContainer'
])
Ext.define("CGP.common.range.view.CompositeRangeTree", {
    extend: 'Ext.tree.Panel',
    alias: 'widget.composite_range_tree',
    autoScroll: true,
    border: '50',
    viewConfig: {
        stripeRows: true,
        markDirty: false//标识修改的字段
    },
    contentAttributeStore: null,//上下文store
    skuAttribute: null,
    showOperatorNodeWin: function (parentNode, currentNode) {
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: '添加OperatorNode节点',
            layout: 'fit',
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    items: [
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            value: 'OperatorNode'
                        },
                        {
                            xtype: 'combo',
                            displayField: 'display',
                            valueField: 'value',
                            editable: false,
                            name: 'type',
                            itemId: 'type',
                            matchFieldWidth: true,
                            allowBlank: false,
                            margin: '5 25',
                            fieldLabel: '合并范围方式',
                            haveReset: true,
                            value: currentNode?.get('type'),
                            tipInfo: '规定了如何合并子节点的范围方式;&&代表取交集;||代表取并集;',
                            store: {
                                xtype: 'store',
                                fields: [
                                    'display',
                                    'value',
                                    'title'
                                ],
                                data: [
                                    {
                                        value: '&&',
                                        display: '&&',
                                        title: '&&'
                                    },
                                    {
                                        value: '||',
                                        display: '||',
                                        title: '||'
                                    }
                                ]
                            },
                        }
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            var data = form.getValue();
                            data.range = data.range || {};
                            data.range.isInclude = data.isInclude;
                            console.log(data)
                            if (parentNode) {
                                parentNode.appendChild(data);
                                parentNode.expand();
                            } else {
                                for (var i in data) {
                                    currentNode.set(i, data[i]);
                                }
                            }
                            win.close();
                        }
                    }
                }
            },
        });
        win.show();
    },
    showExpressionNodeWin: function (parentNode, currentNode) {
        var treePanel = this;
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: parentNode ? '新建节点' : '修改节点',
            layout: 'fit',
            width: 800,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '5 25',
                        width: '100%',
                        allowBlank: false,
                    },
                    isValidForItems: true,
                    useForEach: true,
                    items: [
                        {
                            xtype: 'hiddenfield',
                            name: 'clazz',
                            itemId: 'clazz',
                            value: 'ExpressionNode'
                        },
                        {
                            xtype: 'expression_textarea',
                            name: 'function',
                            itemId: 'function',
                            fieldLabel: '多属性计算表达式',
                            labelAlign: 'top',
                            tipInfo: `如：attrs['width']+attrs['height']+attrs['length']`,
                            contentAttributeStore: treePanel.productContentStore,
                            diySetValue: function (data) {
                                this.setValue(data)
                            },
                            diyGetValue: function (data) {
                                var me = this;
                                return me.getValue();
                            },
                        },
                        {
                            xtype: 'splitbar',
                            title: '多属性计算表达式值范围:'
                        },
                        {
                            xtype: 'simple_constraint_range_form',
                            name: 'range',
                            itemId: 'range',
                            border: false,
                            fieldLabel: 'range',
                            contentAttributeStore: treePanel.productContentStore,
                            skuAttribute: treePanel.skuAttribute,

                        }
                    ],
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            if (currentNode) {
                                me.setValue(currentNode.raw);
                            }
                        }
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            var data = form.getValue();
                            console.log(data);
                            if (parentNode) {
                                parentNode.appendChild(data);
                                parentNode.expand();
                            } else {
                                for (var i in data) {
                                    currentNode.set(i, data[i]);
                                }
                            }
                            win.close();
                        }
                    }
                }
            },
        });
        win.show();
    },
    /**
     * 右鍵菜單
     */
    showRightClickMenu: function (treeView, record, item, index, e, eOpts) {
        var treePanel = treeView.ownerCt;
        e.stopEvent();
        var nodemenu = new Ext.menu.Menu({
            items: [
                {
                    text: "添加OperatorNode节点",
                    hidden: record.raw.clazz != 'OperatorNode',
                    handler: function () {
                        treePanel.showOperatorNodeWin(record);
                    }
                },
                {
                    text: "添加ExpressionNode节点",
                    hidden: record.raw.clazz != 'OperatorNode',
                    handler: function () {
                        treePanel.showExpressionNodeWin(record);
                    }
                }
            ]
        });
        var menuCount = 0;
        for (var i = 0; i < nodemenu.items.items.length; i++) {
            if (!nodemenu.items.items[i].isHidden()) {
                menuCount++;
            }
        }
        if (menuCount > 0) {
            nodemenu.showAt(e.getPoint());//menu的showAt，不要忘记
        }
    },
    isValid: function () {
        var tree = this;
        var valid = true;
        //模糊查找出指定itemId的组件列表
        var components = tree.query('[itemId*=' + tree.componentUUId + ']');
        for (var i = 0; i < components.length; i++) {
            var component = components[i];
            if (component.isValid && component.isValid() == false) {
                valid = false;
            }
        }
        return valid;
    },
    initComponent: function () {
        var me = this;
        me.componentUUId = JSGetUUID();
        var controller = Ext.create('CGP.common.range.controller.Controller');
        me.store = Ext.create('Ext.data.TreeStore', {
            fields: [
                'clazz',
                {
                    name: 'function',
                    type: 'string'
                },
                {
                    name: 'range',
                    type: 'object'
                },
                {
                    name: 'type',
                    type: 'string'
                },
                {
                    name: 'icon',
                    type: 'string',
                    convert: function (value, record) {
                        if (record.raw.clazz == 'OperatorNode') {
                            return path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png';
                        } else if (record.raw.clazz == 'ExpressionNode') {
                            return path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_orange.png';
                        }
                    }
                },
                'isInclude',
            ],
            root: {
                "clazz": "OperatorNode",
                "type": "&&",
            }
        });
        me.columns = {
            defaults: {
                menuDisabled: true,
                sortable: false,
            },
            items: [
                {
                    xtype: 'treecolumn',
                    dataIndex: 'text',
                },
                {
                    xtype: 'gridcolumn',
                    dataIndex: 'text',
                    tdCls: 'vertical-middle',
                    text: '内容',
                    flex: 1,
                    renderer: function (value, metadata, record, row, col, store, gridView) {
                        var clazz = record.get('clazz');
                        if (clazz == 'OperatorNode') {
                            return ' 操作：' + record.get('type');
                        } else if (clazz == 'ExpressionNode') {
                            var range = record.get('range');
                            var str = '计算表达式：' + record.raw.function + ';';
                            if (range.type == 'single') {
                                var result = controller.buildRangeStr(range.range);
                                var str2 = '  表达式值范围：' + result + ';';
                                return JSAutoWordWrapStr(str + str2);
                            } else if (range.type == 'innerFunction') {
                                return str + '内置函数';
                            } else if (range.type == 'composite') {
                                return str + '组合范围';
                            } else {
                                return '';
                            }
                        }
                    }

                },
                {
                    xtype: 'actioncolumn',
                    sortable: false,
                    hidden: me.checkOnly,
                    menuDisabled: true,
                    tdCls: 'flex_center',
                    text: '操作',
                    width: 80,
                    items: [
                        {
                            iconCls: 'icon_create',
                            tooltip: 'Add',
                            isDisabled: function (gridView, rowIndex, colIndex, dom, record) {
                                if (record.raw.clazz == 'OperatorNode') {
                                    return false;
                                } else {
                                    return true;
                                }
                            },
                            handler: function (view, rowIndex, colIndex, a, event, record) {
                                view.ownerCt.showRightClickMenu(view, record, null, null, event, null);
                            }
                        },
                        {
                            iconCls: 'icon_edit',
                            tooltip: 'Edit',
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var treePanel = view.ownerCt;
                                if (record.raw.clazz == 'OperatorNode') {
                                    treePanel.showOperatorNodeWin(null, record);
                                } else if (record.raw.clazz == 'ExpressionNode') {
                                    treePanel.showExpressionNodeWin(null, record);
                                }
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            tooltip: 'Delete',
                            isDisabled: function (gridView, rowIndex, colIndex, dom, record) {
                                return record.isRoot();
                            },
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var store = view.getStore();
                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                function callback(id) {
                                    if (id === 'yes') {
                                        record.parentNode.removeChild(record);
                                        store.remove(record);
                                    }
                                }
                            }
                        }
                    ]
                },
            ]
        };
        me.callParent();
        me.on('afterrender', function () {
            var me = this;
            me.expandAll();
        });
    },
    /**
     *轉換獲取到的數據
     * @returns {null}
     */
    diyGetValue: function () {
        var me = this;
        var rootNode = me.getRootNode();
        var result = '';
        rootNode.cascadeBy(function (node) {
            console.log(arguments)
            if (node.isRoot()) {
                var data = Ext.clone(node.raw);
                node.rawData = data;
                result = node.rawData;
            } else {
                data = Ext.clone(node.raw);
                node.parentNode.rawData.children = node.parentNode.rawData.children || [];
                node.parentNode.rawData.children.push(data);
                node.rawData = data;
            }
        });
        console.log(result)
        return result;
    },
    /**
     *
     * @param data
     */
    diySetValue: function (data) {
        var me = this;
        var render = function () {
            Ext.suspendLayouts();
            me.setRootNode(data)
            me.expandAll();
            Ext.resumeLayouts();
            setTimeout(function () {
                me.doLayout();
            }, 500);
        };
        if (me.rendered) {
            render();
        } else {
            me.on('afterrender', function () {
                render();
            });
        }
    },
    getName: function () {
        return this.name;
    },
    getFieldLabel: function () {
        return '范围';
    }
})

