/**
 * @Description:
 * @author nan
 * @date 2023/4/13
 */
Ext.Loader.syncRequire([
    'CGP.common.rttypetortobject.view.RtTypeToRtObjectForm'
])
Ext.define('CGP.mmaterialprocess.character.processcharacter.view.PathSelectorByMMU', {
        extend: 'Ext.ux.form.field.UxFieldContainer',
        alias: 'widget.pathselectorbymmu',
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
            Ext.apply(Ext.form.VTypes, {
                isMMU: function (value, treeCombo) {//验证方法名
                    var selectNode = treeCombo.selectedRecords[0];
                    if (selectNode) {
                        if (selectNode.get('clazz') == 'com.qpp.qris.eds.domain.material.MMType') {
                            return false;
                        } else {
                            return true;
                        }
                    } else {
                        return false;
                    }
                },
                isMMUText: '非MMU物料'
            });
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
                        if (me.getCurrentData) {
                            var newData = me.getCurrentData();
                            var treeData = JSJsonToTree(newData, me.rootName);//转换成tree的源数据
                            me.store.setRootNode(treeData)
                        }
                        me.selectMMU();
                    }
                }
            ];
            me.callParent();
        },
        selectMMU: function () {
            var me = this;
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                jsonPath: jsonPath,
                title: i18n.getKey('select') + i18n.getKey('MMU'),
                width: 500,
                items: [
                    {
                        xtype: 'errorstrickform',
                        items: [
                            {
                                name: 'material',
                                margin: 25,
                                xtype: 'uxtreecombohaspaging',
                                fieldLabel: i18n.getKey('MMU'),
                                itemId: 'displayMaterial',
                                store: Ext.create('CGP.mmaterialprocess.mbom.store.Material'),
                                displayField: 'name',
                                haveReset: true,
                                valueField: '_id',
                                flex: 1,
                                allowBlank: false,
                                treeWidth: 450,
                                editable: false,
                                selType: 'rowmodel',
                                rootVisible: false,
                                selectChildren: false,
                                canSelectFolders: true,
                                multiselect: false,
                                vtype: 'isMMU',
                                isHiddenCheckSelected: true,
                                selectedRecordsWindowWidth: 500,
                                defaultColumnConfig: {
                                    renderer: function (value, metaData, record) {
                                        if (record.getId()) {
                                            return value + '(' + record.getId() + ')'
                                        }
                                    }
                                },
                                doSearch: function () {
                                    var treePanel = this.ownerCt.ownerCt;
                                    var requestParamValue = this.getValue();
                                    var store = treePanel.store;
                                    if (!Ext.isEmpty(requestParamValue)) {
                                        var oldUrl = store.proxy.url;
                                        store.proxy.url = store.proxy.url.replace(/[{][a-zA-z]+[}]/, requestParamValue);
                                        store.load({
                                            params: {
                                                filter: Ext.JSON.encode([
                                                    {
                                                        "name": "clazz",
                                                        "type": "string",
                                                        "value": "com.qpp.cgp.domain.bom.MaterialType"
                                                    },
                                                    {
                                                        "name": "isQueryChildren",
                                                        "value": false,
                                                        "type": "boolean"
                                                    }
                                                ]),
                                                page: 1//加载时必须为第一页
                                            }
                                        });
                                        store.proxy.url = oldUrl;
                                    }
                                },
                                extraColumn: [
                                    {
                                        text: i18n.getKey('type'),
                                        flex: 1,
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
                                ],
                            }
                        ]
                    }
                ],
                bbar: [
                    '->',
                    {
                        text: i18n.getKey('nextStep'),
                        itemId: 'nextStep',
                        iconCls: 'icon_next_step',//下一步
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var form = win.items.items[0];
                            if (form.isValid()) {
                                win.setLoading(true);
                                var MMUController = Ext.create('CGP.mmaterialprocess.umu.controller.Controller');
                                var selectedNode = form.items.items[0].selectedRecords[0];
                                var result = MMUController.getMMDetail(selectedNode.getId());
                                var rtType = result.rtType;
                                if (rtType) {
                                    win.hide();
                                    me.selectPath(rtType, win);

                                } else {
                                    Ext.Msg.alert(i18n.getKey('prompt'), '该物料无关联rtType,请重新选择物料。');
                                }
                                win.setLoading(false);
                                console.log(result)
                            }
                        }
                    },
                ]
            });
            win.show();
        },
        selectPath: function (rtType, lastWin) {
            var me = this;
            var store = me.store;
            var rtTypeId = rtType.idReference;
            var jsonPathComponent = me.getComponent('jsonPath');
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                title: i18n.getKey('select') + i18n.getKey('node'),
                width: 500,
                height: 600,
                layout: {
                    type: 'fit'
                },
                items: [
                    {
                        xtype: 'rttypetortobjectform',
                        hiddenValue: true,
                        rtTypeId: rtTypeId,
                        rtType: rtType,
                        hideRtType: true,
                    }
                ],
                bbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('lastStep'),
                        iconCls: 'icon_previous_step',
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            lastWin.show();
                            win.destroy();
                        }
                    },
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
                                jsonPathComponent.setValue('$.' + result);
                                win.close();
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