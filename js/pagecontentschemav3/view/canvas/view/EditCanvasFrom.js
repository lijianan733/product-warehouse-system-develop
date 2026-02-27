/**
 * Created by nan on 2021/5/26
 */
Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.canvas.view.ConstraintFieldSet',
    'CGP.pagecontentschemav3.model.PageContentSchema',
    'CGP.pagecontentschemav3.view.canvas.config.Config',
    'CGP.pagecontentschemav3.view.canvas.view.IntentionGrid'
])
Ext.define('CGP.pagecontentschemav3.view.canvas.view.EditCanvasFrom', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.editcanvasform',
    autoScroll: true,
    createOrEdit: 'create',
    canvasStore: null,
    defaults: {
        allowBlank: false,
        width: 500,
        margin: '5 25 5 25'
    },
    data: null,
    recordId: null,
    pageContentSchemaId: null,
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
    initComponent: function () {
        var me = this;
        var recordId = me.recordId;
        var pageContentSchemaId = me.pageContentSchemaId;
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
        var layerTreeStore = Ext.create('Ext.data.TreeStore', {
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
        CGP.pagecontentschemav3.model.PageContentSchema.load(pageContentSchemaId, {
            scope: this,
            success: function (record, operation) {
                var layers = record.raw.layers;
                layerTreeStore.pcsData = record.raw;
                //转换数据结
                if (layers && layers.length > 0) {
                    var newLayers = Ext.clone(layers);
                    JSReplaceKeyName(newLayers, 'items', 'children');
                    var rootNode = layerTreeStore.getRootNode();
                    rootNode.appendChild(newLayers);
                }
            }
        });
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
                value: recordId ? null : JSGetCommonKey(false),
                readOnly: false,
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
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                CGP.pagecontentschemav3.model.PageContentSchema.load(pageContentSchemaId, {
                                    scope: this,
                                    success: function (record, operation) {
                                        var layers = record.raw.layers;
                                        var treeData = JSJsonToTree({
                                            'layers': layers
                                        }, 'layers');//转换成tree的源数据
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
                                    }
                                });
                            }
                        }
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
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                CGP.pagecontentschemav3.model.PageContentSchema.load(pageContentSchemaId, {
                                    scope: this,
                                    success: function (record, operation) {
                                        var layers = record.raw.layers;
                                        var treeData = JSJsonToTree({
                                            'layers': layers
                                        }, 'layers');//转换成tree的源数据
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
                                    }
                                });
                            }
                        }
                    }
                ],
            },
            {
                xtype: 'tabpanel',
                plain: true,
                width: '100%',
                itemId: 'tabPanel',
                defaults: {
                    minHeight: 600,
                    autoScroll: true,
                    layout: 'fit',
                    xtype: 'panel',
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
        me.callParent();
        me.on('afterrender', function () {
            var form = this;
            form.canvasStore = Ext.create("CGP.pagecontentschemav3.view.canvas.store.Canvas", {
                pageContentSchemaId: form.pageContentSchemaId,
                listeners: {
                    load: {
                        fn: function (store) {
                            if (form.recordId) {
                                var record = store.getById(form.recordId);
                                form.createOrEdit = 'edit';
                                form.record = record;
                                form.setValue(record.getData());
                            } else {
                                form.createOrEdit = 'create';
                                form.record = null;
                            }
                        },
                        scope: this,
                        single: true
                    }
                }
            })
        })
    },
})