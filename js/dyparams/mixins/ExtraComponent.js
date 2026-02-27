/**
 * @Description:为field和fieldComponent添加额外功能组件
 * @author nan
 * @date 2023/12/12
 */
Ext.Loader.syncRequire([
    'CGP.common.conditionv2.view.KeyToConditionGrid',
    'CGP.common.conditionv2.controller.MainController',
    'CGP.dyparams.controller.Controller'
])
Ext.define('CGP.dyparams.mixins.ExtraComponent', {
    extend: 'Ext.AbstractPlugin',
    alias: 'plugin.extra_component',
    handler: null,
    componentId: null,
    valueType: 'String',
    /**
     * clazz == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue'
     * clazz == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue'
     * clazz == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue'
     */
    clazz: '',
    targetClazz: '',//target的clazz
    isCreate: false,//是否为新建
    dynamicValueConfig: '',//完整的动态值配置
    groupParamsData: null,//group中的参数数据
    groupAttribute: null,//在group中设置值数据
    deleteSrc: path + 'ClientLibs/extjs/resources//themes/images/shared/fam/clear.png',
    statics: {
        /**
         *
         * @param item attribute
         * @param paramsData
         */

        showValueData: function (item, paramsData) {
            var arr = [];
            paramsData.map(function (item) {
                arr.push({
                    key: item.name,
                    type: 'skuAttribute',
                    valueType: item.valueType,
                    selectType: 'NON',
                    attrOptions: [],
                    required: false,
                    isSku: false,//boolean
                    displayName: item.name,
                    path: 'parameters',//该属性在上下文中的路径
                    keyType: 'skuId',
                    id: item.name,
                    code: item.name,
                    attributeInfo: {},
                    name: item.description//来存下描述信息
                });
            });
            var contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                data: arr
            });
            if (item.value.clazz == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue') {
                var win = Ext.create('CGP.tools.createPathFile.view.createPathCompWindow', {
                    contextStore: contextStore,
                    listeners: {
                        afterrender: function () {
                            if (item.value) {
                                var win = this;
                                var form = win.getComponent('panel');
                                form.diySetValue(item.value);
                            }
                        }
                    }
                });
                win.show();
            } else if (item.value.clazz == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue') {
                var win = Ext.create('CGP.tools.createPathFile.view.createFileCompWindow', {
                    contextStore: contextStore,
                    listeners: {
                        afterrender: function () {
                            if (item.value) {
                                var win = this;
                                var form = win.getComponent('panel');
                                form.diySetValue(item.value);
                            }
                        }
                    }
                });
                win.show();
            } else if (item.value.clazz == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue') {
                var win = Ext.create('Ext.window.Window', {
                    modal: true,
                    constrain: true,
                    title: i18n.getKey('赋值配置'),
                    layout: 'fit',
                    items: [{
                        xtype: 'key_to_condition_grid',
                        name: 'key_to_condition_grid',
                        itemId: 'key_to_condition_grid',
                        maxHeight: 450,
                        minHeight: 250,
                        allowBlank: false,
                        width: 700,
                        maximizable: true,
                        readOnly: true,
                        resultClazz: 'ValueExDto',
                        valueType: item.valueType,
                        contextStore: contextStore,
                        winConfig: {
                            formConfig: {
                                valueType: item.valueType,
                                selectType: 'NON',
                            }
                        }
                    }],
                    listeners: {
                        afterrender: function () {
                            if (item.value) {
                                var win = this;
                                var key_to_condition_grid = win.getComponent('key_to_condition_grid');
                                key_to_condition_grid.diySetValue(item.value.expressionDto);
                            }
                        }
                    }
                });
                win.show();
            }
        },
        /**
         *PCS上下文是动态变化的
         */
        buildPCSContextData: function (data = [], clazz) {
            var controller = Ext.create('CGP.dyparams.controller.Controller', {});
            controller.clazz = window.targetClazz;
            return controller.buildContextData(data);

        },
        /**
         * 获取指定PCS的动态值配置
         */
        getDynamicValueConfig: function (configId) {
            var controller = Ext.create('CGP.dyparams.controller.Controller', {});
            controller.clazz = window.targetClazz;
            return controller.getParameterConfig(configId, controller.clazz);
        },
        /**
         * 保存动态值
         */
        saveDynamicValueConfig: function (data, toggleButtonValue, pcs) {
            if (data) {
                var controller = Ext.create('CGP.dyparams.controller.Controller', {});
                controller.clazz = window.targetClazz;
                return controller.saveParameterConfig(data, toggleButtonValue, pcs);
            }
        }
    },
    /**
     * 在该方法中为组件的extra_component写入组件domTree数据,自定义组件，自行重写
     */
    buildExtraComponent: function (visible = false) {
        var me = this;
        var componentId = me.cmp.id + '-extra_component';
        var container = Ext.create('Ext.container.Container', {
            layout: {
                type: 'table',
                columns: '2',
            },
            ownerCt: me.cmp,
            width: 100,
            scope: me.cmp,
            id: componentId,
            items: [
                {
                    xtype: 'button',
                    text: '动态赋值',
                    iconCls: 'icon_config',
                    margin: '0 0 0 5',
                    width: 80,
                    listeners: {
                        click: function () {
                            var me = this;
                            var plug = me.plugins[0];
                            var clazz = plug.clazz;
                            if (clazz == 'com.qpp.cgp.domain.bom.dynamic.FileNameValue') {
                                plug.editFileNameValue();
                            } else if (clazz == 'com.qpp.cgp.domain.bom.dynamic.PathDataValue') {
                                plug.editPathDataValue();
                            } else if (clazz == 'com.qpp.cgp.domain.bom.dynamic.ExpressionValue') {
                                plug.editElementValue();
                            }
                        },
                        scope: me.cmp
                    }
                },
                {
                    xtype: 'component',
                    width: 16,
                    height: 16,
                    itemId: 'deleteBtn',
                    html: '<img class="tag" title="点击进行清除数据" style="height: 100%;width: 100%;cursor: pointer" src="' + me.deleteSrc + '">',
                    listeners: {
                        el: {
                            click: function () {
                                var me = this;
                                var plug = me.plugins[0];
                                Ext.Msg.confirm('提示', '是否清除当前数据?', function (selector) {
                                    if (selector == 'yes') {
                                        plug.deleteCurrentDynamicValueConfig(window.dynamicValueConfig, null);
                                    }
                                });
                            }.bind(me.cmp)
                        },
                        scope: me.cmp
                    }
                }
            ]
        });
        me.componentId = componentId;
        var str = Ext.DomHelper.generateMarkup(container.getRenderTree(), []);
        me.cmp.extra_componentWidth = 100;
        me.cmp.extra_component = str;
        me.cmp.extrComponent = container;
        me.cmp.extra_componentVisible = me.initVisible();//初始的时候是否显示
        me.cmp.on('afterrender', function () {
            var extra_component = me.cmp.el.query('#' + componentId)[0];
            if (extra_component) {
                setTimeout(function () {
                    //如果是新建，就不显示,编辑时，设置值的操作，在渲染后，故得等待一段时间
                    if (me.isCreate == true) {
                        me.hideExtraComponent();
                        console.log('hide');
                    }
                    //判断是否已经有对应的值
                    me.tagComplete();
                }, 250);
            }
        });
    },
    /**
     * 初始化的时候是否显示
     */
    initVisible: function () {
        return window.enablePCSElementsDynamic;
    },
    /**
     * 在全局的数据源中取对应的数据
     * @param dynamicValueConfig
     */
    getCurrentDynamicValueConfig: function (dynamicValueConfig) {
        var me = this;
        var pathInfo = me.getCurrentPath();
        var result = null;
        var elements = dynamicValueConfig?.elements || [];
        var currentElement = null;
        elements.map(function (item) {
            if (item.selector.path == pathInfo.attributePath) {
                currentElement = item;
            }
        });
        if (currentElement) {
            //有存在对应的selector.path
            //判断是修改，还是添加
            var attributes = currentElement.attributes[0]?.attributes || [];
            attributes.map(function (item, index) {
                if (item.name == pathInfo.property) {
                    result = item;
                }
            });
        } else {
            result = null;
        }
        return result;
    },
    /**
     * 修改动态值配置
     * @param dynamicValueConfig
     * @param currentData
     */
    saveCurrentDynamicValueConfig: function (dynamicValueConfig, currentData) {
        var me = this;
        var pathInfo = me.getCurrentPath();
        var elements = dynamicValueConfig.elements;
        var currentElement = null;
        elements.map(function (item) {
            if (item.selector.path == pathInfo.attributePath) {
                currentElement = item;
            }
        });
        if (currentElement) {
            //有存在对应的selector.path
            //判断是修改，还是添加
            var attributes = currentElement.attributes[0]?.attributes || [];
            var currentAttributeIndex = -1;
            attributes.map(function (item, index) {
                if (item.name == pathInfo.property) {
                    currentAttributeIndex = index;
                }
            });
            if (currentAttributeIndex != -1) {
                attributes[currentAttributeIndex] = (currentData.attributes[0].attributes[0]);

            } else {
                attributes.push(currentData.attributes[0].attributes[0]);
            }
        } else {
            //完全不存在，直接加入
            elements.push(currentData);
        }
        //标识是否已经完成
        me.tagComplete();
    },
    /**
     *
     * @param dynamicValueConfig
     */
    deleteCurrentDynamicValueConfig: function (dynamicValueConfig) {
        var me = this;
        var pathInfo = me.getCurrentPath();
        var elements = dynamicValueConfig.elements;
        var currentElement = null;
        var currentElementIndex = -1;
        elements.map(function (item, index) {
            if (item.selector.path == pathInfo.attributePath) {
                currentElement = item;
                currentElementIndex = index;
            }
        });
        if (currentElement) {
            var attributes = currentElement.attributes[0]?.attributes || [];
            var currentAttributeIndex = -1;
            attributes.map(function (item, index) {
                if (item.name == pathInfo.property) {
                    currentAttributeIndex = index;
                }
            });
            //找到有数据
            if (currentAttributeIndex != -1) {
                attributes.splice(currentAttributeIndex, 1);
                if (attributes.length == 0) {
                    elements.splice(currentElementIndex, 1);
                }
            }
        }
        me.tagComplete();
    },
    /** 每个组件重写下
     *  layer中的内容 $..[?(@._id=='16756460')]
     *  PCS中的内容
     *  canvas中的内容
     */
    getCurrentPath: function () {
        var me = this;
    },
    /**
     * 是否已经在参数分组配置中设置了同名的属性了
     */
    isExtraDyAttributeGroupAttribute: function () {
        var me = this;
        var isExtra = false;
        var pathInfo = me.getCurrentPath();
        var elements = window.dynamicValueConfig.elements || [];
        var currentElement = null;
        elements.map(function (item) {
            if (item.selector.path == pathInfo.attributePath) {
                currentElement = item;
            }
        });
        if (currentElement) {
            var groups = currentElement.attributes[0].groups;
            groups?.map(function (group) {
                var attributes = group.attributes;
                attributes.map(function (attr) {
                    if (attr.name == pathInfo.property) {
                        isExtra = true;
                        me.groupParamsData = group.parameters;
                        me.groupAttribute = attr;
                    }
                })
            })
        }
        return isExtra;
    },
    buildTipInfo: function () {
        var me = this;
        return {
            xtype: 'displayfield',
            hidden: !me.isExtraDyAttributeGroupAttribute(),
            value: '<font color="red" style="font-weight: bold">在当前的DyAttributeGroup中已为该属性赋值;</font><a href="#" style="color: blue">查看</a>',
            listeners: {
                afterrender: function () {
                    var a = this.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                    if (ela) {
                        ela.on("click", function (event) {
                            event.stopEvent();
                            CGP.dyparams.mixins.ExtraComponent.showValueData(me.groupAttribute, me.groupParamsData);
                        });
                    }
                }
            }
        };
    },
    /**
     * 编辑"com.qpp.cgp.domain.bom.dynamic.ExpressionValue"类型的值
     * @constructor
     */
    editElementValue: function () {
        var me = this;
        var pcsContextStore = Ext.data.StoreManager.get('pcsContextStore');
        var pathInfo = me.getCurrentPath();
        var currentData = me.getCurrentDynamicValueConfig(window.dynamicValueConfig);
        console.log(pathInfo);
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            title: '编辑动态取值规则',
            layout: 'fit',
            width: 750,
            height: 350,
            dynamicValueConfig: me.dynamicValueConfig,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    useForEach: true,
                    layout: 'fit',
                    items: [
                        {
                            xtype: 'key_to_condition_grid',
                            flex: 1,
                            name: 'expressionDto',
                            itemId: 'expressionDto',
                            returnType: 'ExpressionDto',
                            allowBlank: true,
                            contextStore: pcsContextStore,
                            winConfig: {
                                formConfig: {
                                    selectType: 'NON',
                                    valueType: me.valueType,
                                    outputValueFieldConfig: {
                                        initBaseConfig: {
                                            clazzReadOnly: false,
                                            defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                            defaultValueType: me.valueType,
                                            valueTypeReadOnly: true,
                                        }
                                    }
                                }
                            },
                        },
                        {
                            xtype: 'hiddenfield',
                            fieldLabel: 'name',
                            name: 'name',
                            itemId: 'name',
                            value: pathInfo.property
                        },
                        {
                            xtype: 'hiddenfield',
                            fieldLabel: 'valueType',
                            name: 'valueType',
                            itemId: 'valueType',
                            value: me.valueType
                        },
                        {
                            xtype: 'hiddenfield',
                            fieldLabel: '描述',
                            name: 'description',
                            itemId: 'description',
                            height: 80,
                            width: 450
                        },

                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                lastStepBtnCfg: me.buildTipInfo(),
                saveBtnCfg: {
                    handler: function (btn) {
                        //组件，canvas,pcs
                        var win = btn.ownerCt.ownerCt;
                        var form = win.getComponent('form');
                        if (form.isValid()) {
                            var data = form.getValue();
                            console.log(data);
                            var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                contextStore: Ext.data.StoreManager.get('pcsContextStore')
                            });
                            var controller = conditionController.builderController(data.expressionDto);
                            var result = {
                                "selector": {
                                    "clazz": "com.qpp.cgp.domain.bom.dynamic.JsonPathSelector",
                                    "path": pathInfo.attributePath
                                },
                                "attributes": [
                                    {
                                        "attributes": [
                                            {
                                                "name": data.name,//属性
                                                'description': data.description,
                                                "value": {
                                                    "valueType": data.valueType,
                                                    "clazz": "com.qpp.cgp.domain.bom.dynamic.ExpressionValue",
                                                    "expression": {
                                                        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                                        "type": data.valueType,
                                                        "expression": controller.generate(),
                                                    },
                                                    "expressionDto": data.expressionDto
                                                },
                                            },
                                        ]
                                    }
                                ]
                            };
                            me.saveCurrentDynamicValueConfig(window.dynamicValueConfig, result);
                            console.log(result);
                            win.close();
                        }
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    if (currentData) {
                        var win = this;
                        var form = win.getComponent('form');
                        form.setValue({
                            name: currentData.name,
                            description: currentData.description,
                            valueType: currentData.value.valueType,
                            expressionDto: currentData.value.expressionDto
                        });
                    }
                }
            }
        });
        win.show();
    },
    /**
     * 编辑"com.qpp.cgp.domain.bom.dynamic.PathDataValue"类型的值
     * @constructor
     */
    editPathDataValue: function () {
        var me = this;
        var pcsContextStore = Ext.data.StoreManager.get('pcsContextStore');
        var pathInfo = me.getCurrentPath();
        var currentData = me.getCurrentDynamicValueConfig(window.dynamicValueConfig);
        console.log(pathInfo);
        var win = Ext.create('CGP.tools.createPathFile.view.createPathCompWindow', {
            contextStore: pcsContextStore,
            bbar: {
                xtype: 'bottomtoolbar',
                lastStepBtnCfg: me.buildTipInfo(),
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('panel');
                        if (form.isValid()) {
                            var data = form.diyGetValue();
                            console.log(data);
                            var result = {
                                "selector": {
                                    "clazz": "com.qpp.cgp.domain.bom.dynamic.JsonPathSelector",
                                    "path": pathInfo.attributePath
                                },
                                "attributes": [
                                    {
                                        "attributes": [
                                            {
                                                "name": pathInfo.property,//属性
                                                'description': '',
                                                "value": data,
                                            },
                                        ]
                                    }
                                ]
                            };
                            me.saveCurrentDynamicValueConfig(window.dynamicValueConfig, result);
                            console.log(result);
                            win.close();
                        }
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    if (currentData) {
                        var win = this;
                        var form = win.getComponent('panel');
                        form.diySetValue(currentData.value);
                    }
                }
            }
        });
        win.show();
    },
    /**
     * 编辑"com.qpp.cgp.domain.bom.dynamic.FileNameValue"类型的值
     * @constructor
     */
    editFileNameValue: function () {
        var me = this;
        var pcsContextStore = Ext.data.StoreManager.get('pcsContextStore');
        var pathInfo = me.getCurrentPath();
        var currentData = me.getCurrentDynamicValueConfig(window.dynamicValueConfig);
        var win = Ext.create('CGP.tools.createPathFile.view.createFileCompWindow', {
            contextStore: pcsContextStore,
            bbar: {
                xtype: 'bottomtoolbar',
                lastStepBtnCfg: me.buildTipInfo(),
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('panel');
                        if (form.isValid()) {
                            var data = form.diyGetValue();
                            console.log(data);
                            var result = {
                                "selector": {
                                    "clazz": "com.qpp.cgp.domain.bom.dynamic.JsonPathSelector",
                                    "path": pathInfo.attributePath
                                },
                                "attributes": [
                                    {
                                        "attributes": [
                                            {
                                                "name": pathInfo.property,//属性
                                                'description': '',
                                                "value": data,
                                            },
                                        ]
                                    }
                                ]
                            };
                            me.saveCurrentDynamicValueConfig(window.dynamicValueConfig, result);
                            console.log(result);
                            win.close();
                        }
                    }
                }
            },
            listeners: {
                afterrender: function () {
                    if (currentData) {
                        var win = this;
                        var form = win.getComponent('panel');
                        form.diySetValue(currentData.value);
                    }
                }
            }
        });
        win.show();
    },
    showExtraComponent: function () {
        var me = this;
        var dom = me.cmp?.el?.query('#' + me.componentId)[0];
        var el = Ext.fly(dom);
        if (el) {
            el.show();
            el.dom.parentNode.style.display = '';
            me.tagComplete();
            me.cmp.doComponentLayout();
        }
    },
    hideExtraComponent: function () {
        var me = this;
        var dom = me.cmp?.el?.query('#' + me.componentId)[0];
        var el = Ext.fly(dom);
        if (el) {
            el.hide();
            el.dom.parentNode.style.display = 'none';
            me.cmp.doComponentLayout();
        }
    },
    init: function () {
        var me = this;
        me.callParent(arguments);
        var old = me.cmp.finishRenderChildren;
        me.cmp.finishRenderChildren = function () {
            old.apply(me.cmp);
            me.cmp.extrComponent.finishRender();
        };
        me.cmp.on('beforerender', function () {
            me.buildExtraComponent();
        });
    },
    /**
     * 标识已经填了
     */
    tagComplete: function () {
        var me = this;
        //标识是否已经配置值
        var currentData = me.getCurrentDynamicValueConfig(window.dynamicValueConfig);
        var extra_component = me.cmp?.el?.query('#' + me.componentId)[0];
        if (extra_component) {
            var button = Ext.fly(extra_component);
            var dom = button.query('[role=img]')[0];
            var el = Ext.fly(dom);
            if (currentData) {
                el?.removeCls('icon_config');
                el?.addCls('icon_accept');
            } else {
                el?.addCls('icon_config');
                el?.removeCls('icon_accept');
            }
        }
    },
})
