/**
 * Created by nan on 2021/5/26
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.canvas.view.ConstraintFieldSet',
    'CGP.pagecontentschemav3.model.PageContentSchema',
    'CGP.pagecontentschemav3.view.canvas.config.Config',
    'CGP.pagecontentschemav3.view.canvas.view.IntentionGrid'
])
Ext.define('CGP.pagecontentschemav3.view.canvasv2.view.EditCanvasFrom', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.edit_canvas_form',
    autoScroll: true,
    defaults: {
        allowBlank: false,
        width: 500,
        margin: '5 25 5 25'
    },
    closable: true,
    isValidForItems: true,
    outTab: null,
    getCurrentPCSData: null,
    canvasGrid: null,
    record: null,
    /**
     * 存入对应的记录里面
     * @param newValue
     */
    saveRecordData: function (newValue) {
        var me = this;
        var leftPanel = me.outTab.getComponent('leftPanel');
        for (var i in newValue) {
            me.record.set(i, newValue[i]);
        }
        me.record.raw = newValue;
        leftPanel.store.proxy.data.map(function (item, index, arr) {
            if (item._id == newValue._id) {
                leftPanel.store.proxy.data[index] = newValue;
            }
        });
    },
    setValue: function (data) {
        var me = this;
        me.createOrEdit = 'edit';
        me.data = data;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.diySetValue) {
                item.diySetValue(data[item.getName()]);
            } else if (item.setValue) {
                item.setValue(data[item.getName()]);
            }
        }
        //特殊处理tabPanel的设置值
        var tabPanel = me.getComponent('tabPanel');
        var constraintPanel = tabPanel.getComponent('constraintPanel');
        var constraints = constraintPanel.getComponent('constraints');
        var intentionPanel = tabPanel.getComponent('intentionPanel');
        var intentions = intentionPanel.getComponent('intentions');
        if (data['constraints']) {
            constraints.setValue(data['constraints']);
        }
        if (data['intentions']) {
            intentions.setValue(data['intentions']);
        }
    },
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.diyGetValue) {
                result[item.getName()] = item.diyGetValue();
            } else if (item.getValue) {
                result[item.getName()] = item.getValue();
            }
        }
        //特殊处理tabPanel的设置值
        var tabPanel = me.getComponent('tabPanel');
        var constraintPanel = tabPanel.getComponent('constraintPanel');
        var constraints = constraintPanel.getComponent('constraints');
        var intentionPanel = tabPanel.getComponent('intentionPanel');
        var intentions = intentionPanel.getComponent('intentions');
        result['constraints'] = constraints.getValue();
        result['intentions'] = intentions.getValue();
        return Ext.Object.merge(me.data || {}, result);
    },
    buildLayerTree: function () {
        var me = this;
        var layerTreeStore = Ext.data.StoreManager.get('layerTreeStore');
        if (Ext.isEmpty(layerTreeStore)) {
            var layerLocalModel = Ext.define('layerLocalModel', {
                extend: 'Ext.data.Model',
                idProperty: '_id',
                fields: [{
                    name: '_id',
                    type: 'string',
                }, {
                    name: 'clazz',
                    type: 'string'
                }, {
                    name: 'icon',
                    type: 'string',
                    convert: function (value, record) {
                        var type = record.get('clazz');
                        var icon = '';
                        if (type == 'Layer') {
                            icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_purple.png';
                        } else if (type == 'Container') {
                            icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_yellow.png';
                        } else {
                            icon = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png';
                        }
                        return icon;
                    }
                }]
            });
            layerTreeStore = Ext.create('Ext.data.TreeStore', {
                storeId: 'layerTreeStore',
                model: layerLocalModel,
                proxy: {
                    type: 'memory',
                    reader: {
                        type: 'json'
                    }
                },
                //太多可能的子类字段，故直接用rawData来获取数据
                root: {
                    expanded: true,
                    children: []
                }
            });
        }
        return layerTreeStore;
    },
    /**
     * 更新当前页面用到的PCS数据
     */
    refreshPCSData: function () {
        var me = this;
        //PCS数据取当前的数据
        var layerTreeStore = Ext.data.StoreManager.get('layerTreeStore');
        var PCSTab = me.outTab;
        var PCSData = Ext.clone(PCSTab.getValue());
        var layers = PCSData.layers;
        layerTreeStore.pcsData = PCSData;
        //转换数据结
        if (layers && layers.length > 0) {
            var newLayers = Ext.clone(layers);
            JSReplaceKeyName(newLayers, 'items', 'children');
            var rootNode = layerTreeStore.getRootNode();
            rootNode.appendChild(newLayers);
        }
        var containPath = me.getComponent('containPath');
        var selector = containPath.getComponent('selector');
        var path = containPath.getComponent('path');
        var treeData = JSJsonToTree({
            'layers': layers
        }, 'layers');
        selector.store.getRootNode().removeAll();
        selector.store.getRootNode().appendChild(treeData.children);
        var treeData2 = JSJsonToTree({
            'layers': layers
        }, 'layers');
        path.store.getRootNode().removeAll();
        path.store.getRootNode().appendChild(treeData2.children);
    },
    initComponent: function () {
        var me = this;
        //创建全局的pcs树store
        me.buildLayerTree();
        me.title = me.record ? `修改_canvas(${me.record.get('_id')})` : `新建_canvas`;
        me.items = [
            {
                name: 'clazz',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('clazz'),
                itemId: 'clazz',
                hidden: true,
                value: 'Canvas'
            },
            {
                name: '_id',
                xtype: 'textfield',
                fieldStyle: 'background-color:silver',
                readOnly: true,
                fieldLabel: i18n.getKey('id'),
                itemId: '_id',
            },
            {
                name: 'description',
                xtype: 'textfield',
                allowBlank: true,
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
            },
            {
                name: 'containPath',
                xtype: 'uxfieldcontainer',
                fieldLabel: i18n.getKey('containPath'),
                itemId: 'containPath',
                labelAlign: 'top',
                tipInfo: '指定要进行约束的容器,目标容器类型必须为container，且readOnly属性值必须为false<br>' +
                    '类型是指Builder程序在查找指定节点的方式不同<br>' +
                    'SelectorCanvasContainerPath必须以$.开头<br>' +
                    'AbsoluteCanvasContainerPath无$.开头',
                defaults: {
                    margin: '5 0 5 50',
                    width: '100%',
                    labelWidth: 80,
                    labelAlign: 'left',
                    allowBlank: false
                },
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('type'),
                        name: 'clazz',
                        itemId: 'clazz',
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'SelectorCanvasContainerPath',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value', 'display'
                            ],
                            data: [{
                                value: 'SelectorCanvasContainerPath',
                                display: 'SelectorCanvasContainerPath'
                            }, {
                                value: 'AbsoluteCanvasContainerPath',
                                display: 'AbsoluteCanvasContainerPath'
                            }]
                        }),
                        listeners: {
                            change: function (combo, newValue, oldValue) {
                                var selector = combo.ownerCt.getComponent('selector');
                                var pathField = combo.ownerCt.getComponent('path');
                                if (newValue == 'SelectorCanvasContainerPath') {
                                    selector.show();
                                    selector.setDisabled(false);
                                    pathField.hide();
                                    pathField.setDisabled(true);
                                } else {
                                    pathField.show();
                                    pathField.setDisabled(false);
                                    selector.hide();
                                    selector.setDisabled(true);
                                }
                            }
                        }
                    },
                    {

                        xtype: 'jsonpathselector',
                        name: 'selector',
                        itemId: 'selector',
                        editable: false,
                        fieldLabel: i18n.getKey('selector'),
                    },
                    {
                        xtype: 'jsonpathselector',
                        name: 'path',
                        itemId: 'path',
                        editable: false,
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('path'),
                        jsonPathWinCfg: {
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
                                                    attribute += "[" + result[i] + "]"
                                                } else {
                                                    if (i > 0) {
                                                        attribute += '.';
                                                    }
                                                    attribute += result[i]
                                                }
                                            }
                                            var textarea = win.jsonPath;
                                            textarea.setValue(attribute);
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
                        },
                    }
                ],
                getErrors: function () {
                    return '不允许为空';
                }
            },
            {
                xtype: 'tabpanel',
                plain: true,
                width: '100%',
                itemId: 'tabPanel',
                margin: '5 5 5 5',
                defaults: {
                    xtype: 'panel',
                    minHeight: 600,
                    autoScroll: true,
                    layout: 'fit',
                },
                isValid: function () {
                    return true;
                },
                items: [
                    {
                        title: '约束',
                        itemId: 'constraintPanel',
                        tbar: {
                            items: [
                                {
                                    xtype: 'splitbutton',
                                    itemId: 'button',
                                    iconCls: 'icon_create',
                                    text: i18n.getKey('create'),
                                    menu: [
                                        {
                                            text: i18n.getKey('自定义约束'),
                                            handler: function (btn) {
                                                var button = btn.ownerCt.ownerButton;
                                                var form = button.ownerCt.ownerCt;
                                                var constraints = form.getComponent('constraints');
                                                constraints.add({
                                                    xtype: 'constraintfieldset',
                                                });
                                            }
                                        },
                                        {
                                            text: i18n.getKey('单图和多文本约束'),
                                            handler: function (btn) {
                                                var button = btn.ownerCt.ownerButton;
                                                var form = button.ownerCt.ownerCt;
                                                var constraints = form.getComponent('constraints');
                                                var controller = Ext.create('CGP.pagecontentschemav3.view.canvas.controller.Controller');
                                                controller.addMultiTextAndSingleImageConstraint(constraints);
                                            }
                                        },
                                        {
                                            text: i18n.getKey('自由元素约束'),
                                            handler: function (btn) {
                                                var button = btn.ownerCt.ownerButton;
                                                var form = button.ownerCt.ownerCt;
                                                var constraints = form.getComponent('constraints');
                                                var controller = Ext.create('CGP.pagecontentschemav3.view.canvas.controller.Controller');
                                                controller.addFreeElementConstraint(constraints);
                                            }
                                        },
                                        {
                                            text: i18n.getKey('背景约束'),
                                            handler: function (btn) {
                                                var button = btn.ownerCt.ownerButton;
                                                var form = button.ownerCt.ownerCt;
                                                var constraints = form.getComponent('constraints');
                                                var controller = Ext.create('CGP.pagecontentschemav3.view.canvas.controller.Controller');
                                                controller.addBackgroundConstraint(constraints);
                                            }
                                        }
                                    ],
                                    handler: function (btn) {
                                        var form = btn.ownerCt.ownerCt;
                                        var constraints = form.getComponent('constraints');
                                        constraints.add({
                                            xtype: 'constraintfieldset'
                                        })
                                    }
                                }
                            ]
                        },
                        items: [
                            {
                                xtype: 'uxfieldcontainer',
                                name: 'constraints',
                                itemId: 'constraints',
                                msgTarget: 'none',
                                width: '100%',
                                layout: {
                                    type: 'table',
                                    columns: 2
                                },
                                setValue: function (data) {
                                    var me = this;
                                    me.setLoading(true);
                                    me.removeAll();
                                    for (var i = 0; i < data.length; i++) {
                                        me.add({
                                            xtype: 'constraintfieldset',
                                            data: data[i]
                                        })
                                    }
                                    me.setLoading(false);
                                },
                                getValue: function () {
                                    var fieldContainer = this;
                                    var result = [];
                                    for (var i = 0; i < fieldContainer.items.items.length; i++) {
                                        var item = fieldContainer.items.items[i];
                                        result.push(item.getValue())
                                    }
                                    return result;
                                },
                                items: []
                            }
                        ]
                    },
                    {
                        title: i18n.getKey('intention'),
                        itemId: 'intentionPanel',
                        items: [{
                            xtype: 'intentiongrid',
                            itemId: 'intentions',
                        }],
                    }
                ]
            }
        ];
        me.tbar = {
            xtype: 'uxedittoolbar',
            disabledButtons: ['create', 'copy', 'reset', 'config', 'help'],
            btnSave: {
                handler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    if (form.isValid()) {
                        var data = form.getValue();
                        console.log(data);
                        if (form.record) {
                            form.canvasGrid.store.proxy.data.map(function (item, index) {
                                if (item._id == data._id) {
                                    form.canvasGrid.store.proxy.data[index] = data;
                                }
                            });
                        } else {
                            form.canvasGrid.store.proxy.data.push(data);
                        }
                        form.canvasGrid.store.load(function () {
                            form.outTab.remove(form);
                            var record = form.canvasGrid.store.findRecord('_id', data._id);
                            form.canvasGrid.getSelectionModel().select(record);
                        });
                    }
                }
            }
        };
        me.callParent();
        me.on('afterrender', function () {
            me.refreshPCSData();
            if (me.record) {
                me.setValue(me.record.getData());
            } else {
                me.getComponent('_id').setValue(JSGetCommonKey());
            }
        });
    },
    refreshData: function (record) {
        var me = this;
        me.record = record;
        if (record) {
            me.show();
            me.setValue(record.getData());
            me.clearErrorMsg();
        } else {
            me.hide();
        }
    }
})