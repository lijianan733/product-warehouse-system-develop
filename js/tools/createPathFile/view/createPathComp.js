/**
 * @author xiu
 * @date 2023/10/16
 * 思路
 * 0.像这样的页面都应该放在errorstrickform中 监听其必填项
 * 默认监听所有field组件 如果需要监听非field组件 需要加isFormField: true标识
 *
 * 1.将页面分为三个部分 模板选择 / 容器 / 查看结果
 *
 * 2.发送templateUrl请求拿到模板集合  放入模板选择组件中 默认选中第一个
 *
 * 3.根据用户选择的模板动态生成 容器内的内容
 *   选中时拿到模板的name 发送templateInfoUrl请求拿到该模板的信息并渲染生成
 *
 * 4.点击生成时 发送createPathUrl请求 拿到结果并显示查看结果
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyValueField',
])
Ext.define('CGP.tools.createPathFile.view.createPathComp', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.create_path_comp',
    layout: 'fit',
    autoScroll: true,
    isDiy: false,
    contextStore: null,
    changeValueExDTO: function (value, contextStore) {
        var result = null;
        if (typeof value === 'object' && value !== null) {
            var me = this,
                mainController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                    contextStore: contextStore
                });
            result = mainController.builderController(value).generate();
        }
        return result;
    },
    diyGetValue: function () {
        const panel = this,
            form = panel.getComponent('form'),
            container = form.getComponent('container'),
            templateComp = form.getComponent('template');

        if (form.isValid()) {
            const template = templateComp.getValue(),
                data = container.diyGetValue(),
                {exportSetting, parameters, diyParameters} = data,
                result = {
                    clazz: "com.qpp.cgp.domain.bom.dynamic.PathDataValue",
                    template: template,
                    valueType: 'String',
                    layers: [exportSetting],
                    variables: panel.isDiy ? diyParameters : parameters
                }
            return result;
        }
    },
    diySetValue: function (data) {
        if (data) {
            const panel = this,
                controller = Ext.create('CGP.tools.createPathFile.controller.Controller'),
                form = panel.getComponent('form'),
                templateComp = form.getComponent('template'),
                container = form.getComponent('container'),
                exportSetting = container.getComponent('exportSetting'),
                parameters = container.getComponent('parameters'),
                diyParameters = container.getComponent('diyParameters'),
                {template, layers, variables} = data;

            templateComp.setValue(template);
            container.clearInfo();
            exportSetting.setValue(layers);
            parameters.diySetValueV2(variables);
            diyParameters.diySetValue(variables);
        }
    },
    initComponent: function () {
        var me = this,
            {contextStore, changeValueExDTO} = me,
            exampleData = [],
            controller = Ext.create('CGP.tools.createPathFile.controller.Controller'),
            templateUrl = controller.getUrl('templateUrl'),
            // 请求模板 拿到模板name
            template = controller.getQuery(templateUrl);

        // 默认赋值第一个选项
        template?.forEach(item => {
            const {name} = item;
            exampleData.push({
                display: name,
                expression: `function expression(args) { return '${name}'; }`,
                tag: name
            })
        })

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                layout: 'vbox',
                autoScroll: true,
                items: [
                    {
                        xtype: 'combovalueexfield',
                        fieldLabel: i18n.getKey('模板选择'),
                        name: 'template',
                        itemId: 'template',
                        resultType: 'String',
                        returnType: 'valueEx',
                        margin: '15 25 5 25',
                        width: 435,
                        exampleData: exampleData,
                        comboConfig: {
                            // matchFieldWidth: false,
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    if (newValue) {
                                        const panel = combo.ownerCt.ownerCt,
                                            container = panel.getComponent('container'),
                                            parameters = container.getComponent('parameters'),
                                            diyParameters = container.getComponent('diyParameters');


                                        if (newValue === 'custom') {
                                            me.isDiy = true;
                                            container.clearInfo();
                                            parameters.setVisible(false);
                                            diyParameters.setVisible(true);
                                        } else {
                                            me.isDiy = false;
                                            // 监听更换模板时 更换请求模板详细信息数据
                                            const templateInfoUrl = controller.getUrl('templateInfoUrl', {
                                                    templateName: newValue
                                                }),
                                                templateInfo = controller.getQuery(templateInfoUrl);
                                            parameters.setVisible(true);
                                            diyParameters.setVisible(false);
                                            // 渲染数据
                                            container.clearInfo();
                                            container.diySetValue(templateInfo);
                                        }
                                    }
                                }
                            }
                        },
                    },
                    {
                        xtype: 'container',
                        name: 'container',
                        itemId: 'container',
                        layout: 'vbox',
                        width: '100%',
                        defaults: {
                            margin: '5 25 5 25',
                            width: 350
                        },
                        clearInfo: function () {
                            const me = this,
                                items = me.items.items
                            items.forEach(item => {
                                item.clearInfo && item.clearInfo()
                            })
                        },
                        diySetValue: function (data) {
                            const me = this,
                                items = me.items.items;
                            items.forEach(item => {
                                const {name} = item;
                                if (['dpi'].includes(name)) {
                                    item.diySetValue ? (item.diySetValue(data['exportSetting'])) : (item.setValue(data['exportSetting']));
                                } else {
                                    item.diySetValue ? (item.diySetValue(data[name])) : (item.setValue(data[name]));
                                }
                            })
                        },
                        diyGetValue: function () {
                            var me = this,
                                items = me.items.items,
                                result = {};
                            items.forEach(item => result[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue());
                            return result;
                        },
                        items: [
                            {
                                xtype: 'combo',
                                name: 'exportSetting',
                                itemId: 'exportSetting',
                                editable: true,
                                allowBlank: false,
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'layer',
                                        {
                                            name: 'componentProperties',
                                            type: 'object'
                                        }
                                    ],
                                    data: []
                                }),
                                valueField: 'layer',
                                displayField: 'layer',
                                fieldLabel: i18n.getKey('目标layer'),
                                diySetValue: function (data) {
                                    const me = this;
                                    me.store.proxy.data = data?.layerSettings;
                                    me.store.load();
                                },
                            },
                            {
                                xtype: 'textfield',
                                name: 'name',
                                itemId: 'name',
                                hidden: true,
                                fieldLabel: i18n.getKey('name'),
                            },
                            {
                                xtype: 'fieldset',
                                name: 'parameters',
                                itemId: 'parameters',
                                width: '100%',
                                title: '<font color="green">' + i18n.getKey('请求参数') + '</font>' + JSCreateFont('red', false, ' *'),
                                layout: 'vbox',
                                defaults: {
                                    xtype: 'key_value_field',
                                    padding: '10 10 10 25',
                                    labelWidth: 60,
                                    width: 450,
                                    allowBlank: false,
                                    returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                    valueType: 'Number',
                                    key_to_condition_grid_config: {
                                        winConfig: {
                                            formConfig: {
                                                valueType: 'Number',
                                                selectType: 'NON',
                                            }
                                        },
                                        contextStore: contextStore,
                                    }
                                },
                                items: [],
                                isFormField: true,
                                isValid: function () {
                                    var me = this,
                                        {hidden} = me,
                                        length = me.items.items.length;

                                    return hidden || !!length;
                                },
                                validate: function () {
                                    const me = this;
                                    return me.isValid();
                                },
                                getFieldLabel: function () {
                                    const me = this;
                                    return me.title;
                                },
                                getErrors: function () {
                                    return '不允许为空';
                                },
                                clearInfo: function () {
                                    const me = this;
                                    me.removeAll();
                                },
                                diySetValue: function (data) {
                                    const me = this;
                                    data?.forEach(item => {
                                        var {defaultValue, name, alias, type} = item,
                                            emptyText = '',
                                            emptyTextGather = {
                                                L: '成品線高度(mm)',
                                                W: '成品線寬度(mm)',
                                            };

                                        ['L', 'W'].includes(name) && (emptyText = emptyTextGather[name]);

                                        var keyValueDTO = defaultValue;

                                        if ((typeof keyValueDTO !== 'object' && keyValueDTO) || keyValueDTO === 0 || keyValueDTO === false) {
                                            keyValueDTO = {
                                                "clazz": "ValueExDto",
                                                "resultType": "Number",
                                                "function": {
                                                    "clazz": "TemplateFunction",
                                                    "template": "function expression(args) { ${isContained} ${P1}};",
                                                    "paragraph": {
                                                        "P1": {
                                                            "clazz": "IfElseStructure",
                                                            "conditions": [],
                                                            "elseStatement": {
                                                                "clazz": "IfCondition",
                                                                "statement": {
                                                                    "clazz": "ReturnStructure",
                                                                    "value": {
                                                                        "clazz": "ConstantValue",
                                                                        "valueType": "Number",
                                                                        "value": defaultValue
                                                                    }
                                                                },
                                                                "condition": null
                                                            }
                                                        }
                                                    }
                                                }
                                            };
                                        }
                                        me.add(
                                            {
                                                xtype: 'key_value_field',
                                                allowBlank: false,
                                                isFormField: true,
                                                returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                                valueType: 'Number',
                                                width: 350,
                                                fieldLabel: name,
                                                name: name,
                                                itemId: name,
                                                alias: alias,
                                                type: type,
                                                emptyText: emptyText,
                                                keyValueDTO: keyValueDTO,
                                                key_to_condition_grid_config: {
                                                    winConfig: {
                                                        formConfig: {
                                                            valueType: 'Number',
                                                            selectType: 'NON',
                                                        }
                                                    },
                                                    contextStore: contextStore,
                                                },
                                            },
                                        )
                                    })
                                },
                                diySetValueV2: function (data) {
                                    const me = this;
                                    data?.forEach((item, index) => {
                                        var {name, value, valueDto} = item,
                                            tagId = `${name}_${index}`;

                                        var keyValueDTO = valueDto;
                                        if (typeof keyValueDTO !== 'object') {
                                            keyValueDTO = null;
                                        }
                                        me.add(
                                            {
                                                xtype: 'key_value_field',
                                                allowBlank: false,
                                                isFormField: true,
                                                returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                                valueType: 'Number',
                                                width: 350,
                                                fieldLabel: name,
                                                name: name,
                                                itemId: tagId,
                                                keyValueDTO: keyValueDTO,
                                                key_to_condition_grid_config: {
                                                    winConfig: {
                                                        formConfig: {
                                                            valueType: 'Number',
                                                            selectType: 'NON',
                                                        }
                                                    },
                                                    contextStore: contextStore,
                                                },
                                            },
                                        )
                                    })
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        items = me.items.items,
                                        result = [];
                                    items.forEach(item => {
                                        const value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                        result.push(
                                            {
                                                name: item.name,
                                                value: changeValueExDTO(value, contextStore),
                                                valueDto: value
                                            }
                                        )
                                    });
                                    return result;
                                },
                            },
                            {
                                xtype: 'uxfieldset',
                                name: 'diyParameters',
                                itemId: 'diyParameters',
                                hidden: true,
                                width: '100%',
                                title: '<font color="green">' + i18n.getKey('请求参数') + '</font>' + JSCreateFont('red', false, ' *'),
                                layout: 'vbox',
                                defaults: {
                                    xtype: 'key_value_field',
                                    padding: '10 10 10 25',
                                    labelWidth: 60,
                                    width: 450,
                                    allowBlank: false,
                                    returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                    valueType: 'Number',
                                    key_to_condition_grid_config: {
                                        winConfig: {
                                            formConfig: {
                                                valueType: 'Number',
                                                selectType: 'NON',
                                            }
                                        },
                                        contextStore: contextStore,
                                    }
                                },
                                extraButtons: {
                                    addBtn: {
                                        xtype: 'button',
                                        margin: '0 0 0 5',
                                        iconCls: 'icon_add',
                                        tooltip: '添加_参数',
                                        componentCls: "btnOnlyIcon",
                                        handler: function (btn) {
                                            const fieldset = btn.ownerCt.ownerCt;

                                            Ext.create('Ext.window.Window', {
                                                modal: false,
                                                constrain: true,
                                                minHeight: 75,
                                                title: i18n.getKey('添加_参数'),
                                                closable: true,
                                                layout: 'fit',
                                                items: [
                                                    {
                                                        xtype: 'errorstrickform',
                                                        itemId: 'form',
                                                        defaults: {
                                                            margin: '10 25 5 25',
                                                            width: 350,
                                                            allowBlank: false,
                                                        },
                                                        items: [
                                                            {
                                                                xtype: 'textfield',
                                                                name: 'name',
                                                                itemId: 'name',
                                                                fieldLabel: i18n.getKey('name'),
                                                            }
                                                        ]
                                                    }
                                                ],
                                                bbar: {
                                                    xtype: 'bottomtoolbar',
                                                    saveBtnCfg: {
                                                        handler: function (btn) {
                                                            var win = btn.ownerCt.ownerCt;
                                                            var form = win.getComponent('form'),
                                                                value = form.getValues();
                                                            if (form.isValid()) {
                                                                const {name} = value;
                                                                fieldset.add({
                                                                    xtype: 'fieldcontainer',
                                                                    width: 500,
                                                                    layout: 'hbox',
                                                                    name: name,
                                                                    itemId: name,
                                                                    diyGetValue: function () {
                                                                        const me = this,
                                                                            total = me.getComponent('total');
                                                                        return total.diyGetValue();
                                                                    },
                                                                    diySetValue: function (data) {
                                                                        const me = this,
                                                                            total = me.getComponent('total');
                                                                        total.diySetValue(data);
                                                                    },
                                                                    items: [
                                                                        {
                                                                            xtype: 'key_value_field',
                                                                            returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                                                            valueType: 'Number',
                                                                            itemId: 'total',
                                                                            name: 'total',
                                                                            width: 400,
                                                                            isFormField: true,
                                                                            allowBlank: false,
                                                                            fieldLabel: i18n.getKey(name),
                                                                            key_to_condition_grid_config: {
                                                                                winConfig: {
                                                                                    formConfig: {
                                                                                        valueType: 'Number',
                                                                                        selectType: 'NON',
                                                                                    }
                                                                                },
                                                                                contextStore: contextStore,
                                                                            },
                                                                        },
                                                                        {
                                                                            xtype: 'button',
                                                                            iconCls: 'icon_error',
                                                                            componentCls: "btnOnlyIcon",
                                                                            itemId: 'switch',
                                                                            name: 'switch',
                                                                            isFilter: false,
                                                                            margin: '0 0 0 5',
                                                                            recordClick: false, //记录点击
                                                                            tooltip: '删除',
                                                                            width: 400,
                                                                            handler: function (btn) {
                                                                                const contaniner = btn.ownerCt.ownerCt,
                                                                                    conditionComp = contaniner.getComponent(name);
                                                                                contaniner.remove(conditionComp);
                                                                            }
                                                                        }
                                                                    ]
                                                                });
                                                                win.close();
                                                            }
                                                        }
                                                    }
                                                }
                                            }).show();
                                        }
                                    },
                                },
                                items: [],
                                isFormField: true,
                                isValid: function () {
                                    var me = this,
                                        {hidden} = me,
                                        length = me.items.items.length;

                                    return hidden || !!length;
                                },
                                validate: function () {
                                    const me = this;
                                    return me.isValid();
                                },
                                getFieldLabel: function () {
                                    const me = this;
                                    return me.title;
                                },
                                getErrors: function () {
                                    return '不允许为空';
                                },
                                clearInfo: function () {
                                    const me = this;
                                    me.removeAll();
                                },
                                diySetValue: function (data) {
                                    const me = this;
                                    data?.forEach((item, index) => {
                                        var {name, value, valueDto} = item,
                                            tagId = `${name}_${index}`;

                                        me.add(
                                            {
                                                xtype: 'fieldcontainer',
                                                width: 500,
                                                layout: 'hbox',
                                                name: name,
                                                itemId: tagId,
                                                diyGetValue: function () {
                                                    const me = this,
                                                        total = me.getComponent('total');
                                                    return total.diyGetValue();
                                                },
                                                diySetValue: function (data) {
                                                    const me = this,
                                                        total = me.getComponent('total');
                                                    total.diySetValue(data);
                                                },
                                                items: [
                                                    {
                                                        xtype: 'key_value_field',
                                                        returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                                                        valueType: 'Number',
                                                        itemId: 'total',
                                                        name: 'total',
                                                        width: 400,
                                                        isFormField: true,
                                                        allowBlank: false,
                                                        fieldLabel: i18n.getKey(name),
                                                        keyValueDTO: valueDto,
                                                        key_to_condition_grid_config: {
                                                            winConfig: {
                                                                formConfig: {
                                                                    valueType: 'Number',
                                                                    selectType: 'NON',
                                                                }
                                                            },
                                                            contextStore: contextStore,
                                                        },
                                                    },
                                                    {
                                                        xtype: 'button',
                                                        iconCls: 'icon_error',
                                                        componentCls: "btnOnlyIcon",
                                                        itemId: 'switch',
                                                        name: 'switch',
                                                        isFilter: false,
                                                        margin: '0 0 0 5',
                                                        recordClick: false, //记录点击
                                                        tooltip: '删除',
                                                        width: 400,
                                                        handler: function (btn) {
                                                            const contaniner = btn.ownerCt.ownerCt,
                                                                conditionComp = contaniner.getComponent(tagId);
                                                            contaniner.remove(conditionComp);
                                                        }
                                                    }
                                                ]
                                            }
                                        )
                                    })
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        items = me.items.items,
                                        result = [];
                                    items.forEach(item => {
                                        const value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                        result.push(
                                            {
                                                name: item.name,
                                                value: changeValueExDTO(value, contextStore),
                                                valueDto: value
                                            }
                                        )
                                    });
                                    return result;
                                },
                            }
                        ]
                    },
                ]
            },
        ];
        me.callParent();
    },
    isValid: function () {
        const panel = this,
            form = panel.getComponent('form');
        return form.isValid();
    }
})
