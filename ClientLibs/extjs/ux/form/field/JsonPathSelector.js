/**
 * Created by nan on 2021/5/26
 * 在JSON数据中选择节点，生成JSONPath字符串
 *
 */
Ext.define('Ext.ux.form.field.JsonPathSelector', {
        extend: 'Ext.ux.form.field.UxFieldContainer',
        alias: 'widget.jsonpathselector',
        layout: 'hbox',
        defaults: {},
        labelAlign: 'left',
        allowBlank: false,
        fieldLabel: i18n.getKey('jsonPath'),
        jsonPathWinCfg: null,
        store: null,
        rawData: null,
        value: null,
        getCurrentData: null,//一个方法，用于获取新的store数据源
        rootName: null,//根节点名称
        textareaConfig: null,
        isValid: function () {
            var me = this;
            var jsonPath = me.getComponent('jsonPath')
            if (me.disabled == true) {
                return true
            } else {
                if (jsonPath.isValid()) {
                    return true;
                } else {
                    me.Errors[me.getFieldLabel()] = '该输入项为必输项';
                    return me.getComponent('jsonPath').isValid();
                }
            }
        },
        diySetValue: function (data) {
            var me = this;
            me.getComponent('jsonPath').setValue(data);
        },
        diyGetValue: function () {
            var me = this;
            return me.getComponent('jsonPath').getValue();
        },
        initComponent: function () {
            var me = this;
            var treeData = JSJsonToTree(me.rawData, me.rootName);//转换成tree的源数据
            me.store = Ext.create('Ext.data.TreeStore', {
                autoLoad: true,
                fields: [
                    'text', 'value'
                ],
                proxy: {
                    type: 'memory'
                },
                root: {
                    expanded: true,
                    children: treeData.children
                }
            });
            me.items = [
                Ext.Object.merge({
                    xtype: 'textarea',
                    itemId: 'jsonPath',
                    name: 'jsonPath',
                    margin: '0 5 0 0',
                    flex: 1,
                    readOnly: false,
                    allowBlank: false,
                    fieldLabel: false,
                    value: me.value,
                }, me.textareaConfig),
                {
                    xtype: 'button',
                    text: i18n.getKey('choice'),
                    width: 65,
                    hidden: me.hideChangeMaterialPath,
                    handler: function (btn) {
                        var container = btn.ownerCt;
                        var jsonPath = container.getComponent('jsonPath');
                        var jsonPathValue = jsonPath.getValue();
                        if (me.getCurrentData) {
                            var newData = me.getCurrentData();
                            var treeData = JSJsonToTree(newData, me.rootName);//转换成tree的源数据
                            me.store.setRootNode(treeData)
                            /*   var rootNode = me.store.getRootNode();
                               rootNode.removeAll();
                               rootNode.appendChild(treeData);*/
                        }
                        me.selectPath(jsonPathValue, jsonPath);
                    }
                }
            ];
            me.callParent();
        },
        selectPath: function (jsonPathValue, jsonPath) {
            var me = this;
            var store = me.store;
            var win = Ext.create('Ext.window.Window', Ext.Object.merge({
                modal: true,
                constrain: true,
                jsonPath: jsonPath,
                title: i18n.getKey('select') + i18n.getKey('node'),
                width: 500,
                height: 600,
                maximizable: true,
                layout: {
                    type: 'fit'
                },
                items: [
                    {
                        xtype: 'jsontreepanel',
                        itemId: 'treePanel',
                        readOnly: true,
                        store: store,
                        columns: {
                            items: [
                                {
                                    xtype: 'treecolumn',
                                    text: 'key',
                                    dataIndex: 'text',
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        metadata.tdAttr = 'data-qtip="双击属性添加到表达式中"';
                                        return value;
                                    }
                                }
                            ]
                        },
                    }
                ],
                bbar: [
                    '->',
                    {
                        text: i18n.getKey('confirm'),
                        itemId: 'okBtn',
                        iconCls: 'icon_agree',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var treePanel = win.items.items[0];
                            var selection = treePanel.getSelectionModel().getSelection();
                            if (selection.length > 0) {
                                var result = [];
                                var record = selection[0];
                                //获取节点名
                                record.bubble(function (node) {
                                    if (node.isRoot() == true) {
                                        return false;
                                    } else {
                                        result.push(node.get('text'));
                                    }
                                });
                                var result = result.reverse();
                                var attribute = '';
                                //构建路径
                                for (var i = 0; i < result.length; i++) {
                                    if (Ext.isNumeric(result[i])) {
                                        /*
                                                                                attribute += "['" + result[i] + "']"//后台的java处理程序无法跑
                                        */
                                        attribute += "[" + result[i] + "]"
                                    } else {
                                        if (i > 0) {
                                            attribute += '.';
                                        }
                                        attribute += result[i]
                                    }
                                }
                                var textarea = win.jsonPath;
                                textarea.selectPathKey = attribute;
                                textarea.setValue('$.' + attribute);
                                win.close();
                            }
                        }
                    }, {
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            win.close();
                        }
                    }
                ]
            }, me.jsonPathWinCfg));
            win.show();
        }
    }
)