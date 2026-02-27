/**
 * @author xiu
 * @date 2023/10/16
 */
Ext.define('CGP.tools.createPathFile.view.createLayerParamComp', {
    extend: 'Ext.container.Container',
    alias: 'widget.create_layer_param_comp',
    title: i18n.getKey('生成File'),
    layout: 'vbox',
    autoScroll: true,
    isFormField: true,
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
    initComponent: function () {
        const me = this;
        me.items = [
            {
                xtype: 'splitbar',
                itemId: 'splitbar',
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: JSCreateFont('green', true, me.title) + JSCreateFont('red', true, ' *')
                    },
                    {
                        xtype: 'button',
                        itemId: 'addBtn',
                        iconCls: 'icon_add',
                        text: i18n.getKey('添加'),
                        margin: '2 10 0 10',
                        menu: [],
                    },
                    {
                        xtype: 'button',
                        itemId: 'clearBtn',
                        iconCls: 'icon_clear',
                        text: i18n.getKey('清空'),
                        margin: '2 0 0 0',
                        handler: function (btn) {
                            const panel = btn.ownerCt.ownerCt,
                                container = panel.getComponent('container');

                            Ext.Msg.confirm('提示', '确定删除？', function (selector) {
                                if (selector === "yes") {
                                    container.removeAll();
                                }
                            })
                        }
                    },
                ]
            },
            {
                xtype: 'container',
                itemId: 'container',
                width: '100%',
                autoScroll: true,
                layout: 'vbox',
                defaults: {
                    margin: '5 25 5 0',
                },
                items: [],
                listeners: {
                    remove: function (comp, item) {
                        var {itemId} = item,
                            container = comp.ownerCt,
                            splitbar = container.getComponent('splitbar'),
                            addBtn = splitbar.getComponent('addBtn'),
                            items = addBtn.menu.items.items,
                            menuBtn = addBtn.menu.getComponent(itemId);

                        menuBtn?.setVisible(true);
                        var allHidden = items.every(function (btn) {
                            return btn.hidden === true;
                        });

                        // addBtn?.setDisabled(allHidden);
                    },
                    add: function (comp, item) {
                        var {itemId} = item,
                            container = comp.ownerCt,
                            splitbar = container.getComponent('splitbar'),
                            addBtn = splitbar.getComponent('addBtn'),
                            items = addBtn.menu.items.items,
                            menuBtn = addBtn.menu.getComponent(itemId);

                        menuBtn?.setVisible(false);
                        var allHidden = items.every(function (btn) {
                            return btn.hidden === true;
                        });

                        // addBtn?.setDisabled(allHidden);
                    }
                },
                diyGetValue: function () {
                    const me = this,
                        items = me.items.items,
                        result = [];

                    items.forEach(item => result.push(item.diyGetValue()));
                    return result;
                }
            }
        ];
        me.callParent();
    },
    mockData: {
        "dpi": 72,
        "layerSettings": [
            {
                "layer": "Bleeds",
                "componentProperties": [
                    {
                        "component": "Path",
                        "properties": {
                            "stroke": "",
                            "stroke-width": ""
                        }
                    },
                    {
                        "component": "Text",
                        "properties": {
                            "fill": ""
                        }
                    }
                ]
            },
            {
                "layer": "Cut",
                "componentProperties": [
                    {
                        "component": "Path",
                        "properties": {
                            "stroke": "",
                            "stroke-width": ""
                        }
                    },
                    {
                        "component": "Text",
                        "properties": {
                            "fill": ""
                        }
                    }
                ]
            },
            {
                "layer": "Safe",
                "componentProperties": [
                    {
                        "component": "Path",
                        "properties": {
                            "stroke": "",
                            "stroke-width": "",
                            "stroke-dasharray": ""
                        }
                    },
                    {
                        "component": "Text",
                        "properties": {
                            "fill": ""
                        }
                    }
                ]
            },
            {
                "layer": "Bleeds_Cut_White_Mask",
                "componentProperties": [
                    {
                        "component": "Path",
                        "properties": {
                            "fill": "",
                            "opacity": 0
                        }
                    }
                ]
            }
        ],
        "paddingTop": 0,
        "paddingBottom": 0,
        "paddingLeft": 0,
        "paddingRight": 0
    },
    clearInfo: function () {
        const me = this,
            splitbar = me.getComponent('splitbar'),
            container = me.getComponent('container'),
            addBtn = splitbar.getComponent('addBtn');

        addBtn.menu.removeAll();
        container.removeAll();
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
    isValid: function () {
        const me = this,
            splitbar = me.getComponent('splitbar'),
            container = me.getComponent('container'),
            items = container.items.items,
            isValid = !!items.length;

        splitbar.el.setStyle('border-color', isValid ? 'silver' : '#c13127')
        return isValid;
    },

    diySetValue: function (data) {
        const me = this,
            {contextStore, mockData} = me,
            container = me.getComponent('container'),
            splitbar = me.getComponent('splitbar'),
            addBtn = splitbar.getComponent('addBtn');

        function renderData(data) {
            const {layerSettings} = data;

            addBtn.menu.removeAll();
            // 渲染
            layerSettings?.forEach(item => {
                const {layer, componentProperties} = item;

                // 渲染按钮
                addBtn.menu.add(
                    {
                        text: layer,
                        itemId: layer,
                        disabledCls: 'menu-item-display-none',
                        handler: function () {
                            container.add(me.renderComp(item));
                        }
                    },
                )

                // 渲染组件
                container.add(me.renderComp(item));
            })
        }

        !data && (data = mockData);

        renderData(data);
    },
    diySetValueV2: function (data) {
        const me = this,
            {contextStore} = me,
            container = me.getComponent('container'),
            splitbar = me.getComponent('splitbar'),
            addBtn = splitbar.getComponent('addBtn');

        function renderData(data) {
            addBtn.menu.removeAll();


            if (!data?.layerSettings?.length) {
                me.renderBtn();
            }

            // 渲染
            if (data) {
                data.forEach(item => {
                    const {name, components} = item;
                    // 渲染按钮
                    addBtn.menu.add({
                        text: name,
                        itemId: name,
                        disabledCls: 'menu-item-display-none',
                        handler: function () {
                            container.add(me.renderCompV2(item));
                        }
                    });

                    // 渲染组件
                    container.add(me.renderCompV2(item));
                })
            }

            console.log(addBtn);
        }

        renderData(data);
    },
    diyGetValue: function () {
        var me = this,
            container = me.getComponent('container');

        return container.diyGetValue();
    },
    renderBtn: function () {
        const me = this,
            {contextStore, mockData} = me,
            container = me.getComponent('container'),
            splitbar = me.getComponent('splitbar'),
            addBtn = splitbar.getComponent('addBtn'),
            {layerSettings} = mockData;

        layerSettings?.forEach(item => {
            const {layer, componentProperties} = item;
            // 渲染按钮
            addBtn.menu.add({
                text: layer,
                itemId: layer,
                disabledCls: 'menu-item-display-none',
                handler: function () {
                    container.add(me.renderComp(item));
                }
            });
        })
    },
    renderComp: function (item) {
        const me = this,
            {contextStore} = me,
            {layer, componentProperties} = item,
            childrenItems = [];
        // 中层container
        componentProperties.forEach(childItem => {
            const {component, properties} = childItem,
                fieldItems = [];

            // 内层field
            for (let fieldItem in properties) {
                var keyValueDTO = properties[fieldItem];
                if ((typeof keyValueDTO !== 'object' && keyValueDTO) || keyValueDTO === 0 || keyValueDTO === false) {
                    keyValueDTO = {
                        "clazz": "ValueExDto",
                        "resultType": "String",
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
                                                "valueType": "String",
                                                "value": keyValueDTO
                                            }
                                        },
                                        "condition": null
                                    }
                                }
                            }
                        }
                    };
                }
                fieldItems.push(
                    {
                        xtype: 'key_value_field',
                        width: 400,
                        name: fieldItem,
                        itemId: fieldItem,
                        fieldLabel: fieldItem,
                        labelWidth: 120,
                        isFormField: true,
                        allowBlank: false,
                        keyValueDTO: keyValueDTO,
                        padding: '10 10 10 25',
                        returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                        valueType: 'String',
                        key_to_condition_grid_config: {
                            winConfig: {
                                formConfig: {
                                    valueType: 'String',
                                    selectType: 'NON',
                                }
                            },
                            contextStore: contextStore,
                        }
                    }
                )
            }

            childrenItems.push(
                {
                    xtype: 'container',
                    width: '100%',
                    layout: 'hbox',
                    diyGetValue: function () {
                        const me = this,
                            result = {},
                            items = me.items.items;

                        items.forEach(item => {
                            const {name} = item;
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                        })

                        return result;
                    },
                    items: [
                        {
                            xtype: 'displayfield',
                            flex: 1,
                            name: 'name',
                            displayValue: component,
                            diyGetValue: function () {
                                const me = this;
                                return me.displayValue;
                            },
                            value: JSCreateFont('green', true, component, 15)
                        },
                        {
                            xtype: 'container',
                            flex: 3,
                            layout: 'vbox',
                            name: 'properties',
                            itemId: 'properties',
                            diyGetValue: function () {
                                const _me = this,
                                    items = _me.items.items,
                                    result = {};

                                items.forEach(item => {
                                    const {name} = item,
                                        value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                    result[name] = me.changeValueExDTO(value, contextStore);
                                })

                                return result;
                            },
                            items: fieldItems
                        },
                        {
                            xtype: 'container',
                            flex: 3,
                            hidden: true,
                            layout: 'vbox',
                            name: 'propertiesDto',
                            diyGetValue: function () {
                                const _me = this,
                                    container = _me.ownerCt,
                                    properties = container.getComponent('properties'),
                                    items = properties.items.items,
                                    result = {};

                                items.forEach(item => {
                                    const {name} = item,
                                        value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                    result[name] = value;
                                })

                                return result;
                            },
                        }
                    ]
                }
            )
        })

        // 外层fieldset
        const result = {
            xtype: 'uxfieldset',
            name: layer,
            itemId: layer,
            width: '100%',
            minHeight: 180,
            title: '<font color="green">' + layer + '</font>',
            layout: 'vbox',
            defaults: {
                padding: '10 10 10 25',
                labelWidth: 60,
            },
            legendItemConfig: {
                deleteBtn: {
                    hidden: false,
                    disabled: false,
                    isUsable: false,//初始化时，是否是禁用
                    handler: function (btn) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                            if (selector == 'yes') {
                                //触发修改事件
                                var me = btn.ownerCt.ownerCt,
                                    container = me.ownerCt;
                                container.remove(me);
                            }
                        })
                    }
                }
            },
            items: childrenItems,
            diyGetValue: function () {
                const me = this,
                    items = me.items.items,
                    result = [];

                items.forEach(item => result.push(item.diyGetValue()));

                return {
                    name: layer,
                    components: result
                };
            }
        }

        return result;
    },
    renderCompV2: function (item) {
        const me = this,
            {contextStore} = me,
            {name, components} = item,
            childrenItems = [];

        // 中层container
        components.forEach(childItem => {
            const {name, properties, propertiesDto} = childItem,
                fieldItems = [];

            // 内层field
            for (let fieldItem in properties) {
                fieldItems.push(
                    {
                        xtype: 'key_value_field',
                        width: 400,
                        name: fieldItem,
                        itemId: fieldItem,
                        fieldLabel: fieldItem,
                        labelWidth: 120,
                        isFormField: true,
                        allowBlank: false,
                        keyValueDTO: propertiesDto ? propertiesDto[fieldItem] : '',
                        padding: '10 10 10 25',
                        returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                        valueType: 'String',
                        key_to_condition_grid_config: {
                            winConfig: {
                                formConfig: {
                                    valueType: 'String',
                                    selectType: 'NON',
                                }
                            },
                            contextStore: contextStore,
                        }
                    }
                )
            }

            childrenItems.push(
                {
                    xtype: 'container',
                    width: '100%',
                    layout: 'hbox',
                    diyGetValue: function () {
                        const me = this,
                            result = {},
                            items = me.items.items;

                        items.forEach(item => {
                            const {name} = item;
                            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                        })

                        return result;
                    },
                    items: [
                        {
                            xtype: 'displayfield',
                            flex: 1,
                            name: 'name',
                            displayValue: name,
                            diyGetValue: function () {
                                const me = this;
                                return me.displayValue;
                            },
                            value: JSCreateFont('green', true, name, 15)
                        },
                        {
                            xtype: 'container',
                            flex: 3,
                            layout: 'vbox',
                            name: 'properties',
                            itemId: 'properties',
                            diyGetValue: function () {
                                const _me = this,
                                    items = _me.items.items,
                                    result = {};

                                items.forEach(item => {
                                    const {name} = item,
                                        value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                    result[name] = me.changeValueExDTO(value, contextStore);
                                })

                                return result;
                            },
                            items: fieldItems
                        },
                        {
                            xtype: 'container',
                            flex: 3,
                            hidden: true,
                            layout: 'vbox',
                            name: 'propertiesDto',
                            diyGetValue: function () {
                                const _me = this,
                                    container = _me.ownerCt,
                                    properties = container.getComponent('properties'),
                                    items = properties.items.items,
                                    result = {};

                                items.forEach(item => {
                                    const {name} = item,
                                        value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                    result[name] = value;
                                })

                                return result;
                            },
                        }
                    ]
                }
            )
        })

        // 外层fieldset
        const result = {
            xtype: 'uxfieldset',
            name: name,
            itemId: name,
            width: '100%',
            minHeight: 180,
            title: '<font color="green">' + name + '</font>',
            layout: 'vbox',
            defaults: {
                padding: '10 10 10 25',
                labelWidth: 60,
            },
            legendItemConfig: {
                deleteBtn: {
                    hidden: false,
                    disabled: false,
                    isUsable: false,//初始化时，是否是禁用
                    handler: function (btn) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                            if (selector == 'yes') {
                                //触发修改事件
                                var me = btn.ownerCt.ownerCt,
                                    container = me.ownerCt;
                                container.remove(me);
                            }
                        })
                    }
                }
            },
            items: childrenItems,
            diyGetValue: function () {
                const me = this,
                    items = me.items.items,
                    result = [];

                items.forEach(item => result.push(item.diyGetValue()));

                return {
                    name: name,
                    components: result
                };
            }
        }

        return result;
    }
})