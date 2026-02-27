/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.common.rttypetortobject.view.RtTypeToRtObjectForm'
])
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.PathSelector', {
        extend: 'Ext.ux.form.field.UxFieldContainer',
        alias: 'widget.pathselector',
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
                {
                    xtype: 'textarea',
                    itemId: 'jsonPath',
                    name: 'jsonPath',
                    margin: '0 5 0 0',
                    flex: 1,
                    readOnly: false,
                    allowBlank: false,
                    fieldLabel: false,
                    value: me.value,
                },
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
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                jsonPath: jsonPath,
                title: i18n.getKey('选择属性'),
                width: 500,
                height: 600,
                layout: {
                    type: 'fit'
                },
                items: [
                    {
                        xtype: 'rttypetortobjectform',
                        hiddenValue: true,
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
                                        result.push(node.get('name'));
                                    }
                                });
                                result = result.reverse();
                                result = result.join('.')
                                //构建路径
                                var textarea = win.jsonPath;
                                textarea.setValue('$.' + result);
                                win.close();
                            } else {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请选择一属性进行操作'));
                            }
                        }
                    },
                    {
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            win.close();
                        }
                    }
                ]
            });
            win.show();
        }
    }
)