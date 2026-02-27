/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.DiySelector',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.LocationMVTGridCombo',
    'CGP.common.condition.view.ExpressionTextarea',
    'CGP.common.conditionv2.view.KeyValueField',
    'CGP.common.conditionv2.controller.MainController',
    'CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.CollectionGridField'
])
Ext.define("CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.TargetSelector", {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.target_selector',
    name: 'targetSelector',
    itemId: 'targetSelector',
    readOnly: true,
    margin: '5 25 5 0',
    layout: 'vbox',
    title: i18n.getKey('targetSelector'),
    defaults: {
        labelWidth: 60,
        width: '100%',
    },
    contextTemplate: null,
    productViewConfigId: null,
    productBomConfigId: null,
    controller: null,
    rawData: null,
    diySetValue: function (data) {
        var me = this;
        this.rawData = data;
        if (data) {
            me.setValue(data);
        } else {
            var disabledBtn = me.legend.getComponent('disabledBtn');
            if (disabledBtn.hidden == false) {//有该功能
                disabledBtn.isUsable = true;
                disabledBtn.handler();
            }
        }
    },
    diyGetValue: function () {
        return this.getValue();
    },
    /**
     * 获取PC选择器的上下文
     * pcQty,pciQty,curNavItem这个几个上下文是新加上的
     * 只有在args.context中存在
     */
    getPCContextStore: function () {
        var normalContextStore = Ext.data.StoreManager.get('contentAttributeStore');
        var data = Ext.clone(normalContextStore.proxy.data);
        var arr = ['pcQty', 'pciQty', 'curNavItem'];
        arr.map(function (item) {
            var keyType = 'special';
            var valueType = (item == 'pcQty' || item == 'pciQty') ? 'Number' : 'Object';
            data.push({
                key: item,
                type: 'attribute',//无实际作用
                valueType: valueType,
                selectType: 'NON',
                attrOptions: [],
                required: false,
                isDesc: false,//是否为Design属性
                isSku: false,//boolean
                displayName: item,
                path: 'args.context',//该属性在上下文中的路径
                keyType: keyType,
                keyTypeDisplay: 'PC上下文',
                code: item,
                attributeInfo: {
                    id: item,
                    name: item,
                    valueType: 'Number',
                    code: item,
                    displayName: item,
                    attribute: {
                        valueType: 'Number',
                    }
                },
                name: item,
                id: item,
                allowArgsToAttrs: false,//是否允许转成attrs
            });
        });
        var pcContextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            data: data
        });
        return pcContextStore;
    },
    getAllMVTData: function (productViewConfigId) {
        //获取三种mvt,全部数据
        var allMVTData = [];
        var url = adminPath + `api/materialMvts/productConfigView/${productViewConfigId}/getAllMvt`;
        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    allMVTData = responseText.data;
                }
            }
        });
        return allMVTData;
    },
    initComponent: function () {
        var me = this;
        var allMVTData = me.getAllMVTData(me.productViewConfigId);
        var pcContextStore = me.getPCContextStore();
        me.items = [
            {
                xtype: 'combo',
                name: 'clazz',
                itemId: 'clazz',
                fieldLabel: i18n.getKey('选择策略'),
                queryMode: 'local',
                editable: false,
                value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.IdTargetSelector',
                displayField: 'name',
                valueField: 'value',
                store: {
                    xtype: 'store',
                    fields: ['name', 'value'],
                    data: [
                        {
                            name: '标识符选择策略',
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.IdTargetSelector'
                        },
                        {
                            name: 'JsonPath选择策略',
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.JsonPathTargetSelector'
                        },
                        {
                            name: '表达式选择策略',
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionTargetSelector'
                        },
                        {
                            name: 'PC选择策略',
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypePageContentsTargetSelector'
                        },
                        //从多个PMVT里面取pc 来组成展示的页面需要的内容，可以从一个PMVT里面取不同序号的pc随意组合成指定的内容
                        {
                            name: '多面PC选择组合策略',
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCCollectionSelector'
                        }
                    ]
                },
                mapping: {
                    'common': ['clazz'],
                    'com.qpp.cgp.domain.product.config.view.navigation.config.v4.IdTargetSelector': ['schemaVersion', 'targetId', 'targetClazz', 'targetCode', 'materialPath'],
                    'com.qpp.cgp.domain.product.config.view.navigation.config.v4.JsonPathTargetSelector': ['schemaVersion', 'selector'],
                    'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionTargetSelector': ['schemaVersion', 'expression', 'targetClazz'],
                    'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypePageContentsTargetSelector': ['schemaVersion', 'materialViewTypeCode', 'materialPath', 'filter'],
                    'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCCollectionSelector': ['schemaVersion', 'collection']
                },
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        var fieldContainer = comp.ownerCt;
                        fieldContainer.setWidth(450);
                        var schemaVersion = fieldContainer.getComponent('schemaVersion').getValue();
                        for (var i = 0; i < fieldContainer.items.items.length; i++) {
                            var item = fieldContainer.items.items[i];
                            if (Ext.Array.contains(comp.mapping['common'], item.itemId)) {
                                continue;
                            } else if (Ext.Array.contains(comp.mapping[newValue], item.itemId)) {
                                item.show();
                                item.setDisabled(false);
                            } else {
                                item.hide();
                                item.setDisabled(true);
                            }
                        }
                        if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.IdTargetSelector') {
                            var targetClazz = fieldContainer.getComponent('targetClazz');
                            var targetCode = fieldContainer.getComponent('targetCode');
                            var targetId = fieldContainer.getComponent('targetId');
                            targetId.setVisible(schemaVersion == 1);
                            targetId.setDisabled(!(schemaVersion == 1));
                            targetCode.setVisible(schemaVersion != 1);
                            targetCode.setDisabled(!(schemaVersion != 1));
                            targetClazz.setDisabled(!(schemaVersion != 1));
                            targetClazz.setVisible(false);
                        } else if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionTargetSelector') {
                            var expression = fieldContainer.getComponent('expression');
                            var targetClazz = fieldContainer.getComponent('targetClazz');
                            expression.show();
                            expression.setDisabled(false);
                            targetClazz.setVisible(schemaVersion != 1);
                            targetClazz.setDisabled(schemaVersion == 1);
                        } else if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.JsonPathTargetSelector') {


                        } else if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypePageContentsTargetSelector') {
                            //schemaVersion固定为2
                            fieldContainer.getComponent('schemaVersion').setValue(2);
                            fieldContainer.getComponent('schemaVersion').setVisible(false);
                        } else if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCCollectionSelector') {
                            //schemaVersion固定为2
                            fieldContainer.getComponent('schemaVersion').setValue(2);
                            fieldContainer.getComponent('schemaVersion').setVisible(false);
                        }
                    }
                }
            },
            //空值和1都是用id来取值,2标识用code来取
            {
                xtype: 'combo',
                name: 'schemaVersion',
                itemId: 'schemaVersion',
                fieldLabel: '选择目标方式',
                valueField: 'value',
                displayField: 'display',
                value: 2,
                editable: false,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [

                        {
                            value: 1,
                            display: '通过Id选择'
                        },
                        {
                            value: 2,
                            display: '通过Code选择'
                        },
                    ]
                },
                diySetValue: function (data) {
                    if (data == 2) {
                        this.setValue(2);
                    } else {
                        this.setValue(1);
                    }
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var clazz = field.ownerCt.getComponent('clazz').getValue();
                        var targetCode = field.ownerCt.getComponent('targetCode');
                        var targetId = field.ownerCt.getComponent('targetId');
                        var targetClazz = field.ownerCt.getComponent('targetClazz');
                        if (clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.IdTargetSelector') {
                            targetCode.setVisible(newValue == 2);
                            targetCode.setDisabled(newValue == 1);
                            targetId.setVisible(newValue == 1);
                            targetId.setDisabled(newValue == 2);
                        } else if (clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionTargetSelector') {
                            targetClazz.setVisible(newValue == 2);
                            targetClazz.setDisabled(newValue == 1);
                        }
                    }
                }
            },
            {
                xtype: 'diy_selector',
                name: 'targetId',
                itemId: 'targetId',
                fieldLabel: i18n.getKey('targetID'),
                hidden: true,
                disabled: true,
                allowBlank: true,
                selectorType: 'idSelector',
                productViewConfigId: me.productViewConfigId,
                targetConfig: {
                    xtype: 'numberfield',
                    readOnly: true,
                },
            },
            {
                xtype: 'diy_selector',
                name: 'targetCode',
                itemId: 'targetCode',
                fieldLabel: i18n.getKey('targetCode'),
                selectorType: 'codeSelector',
                productViewConfigId: me.productViewConfigId,
                targetConfig: {
                    xtype: 'textfield',
                    readOnly: true,
                },
            },
            {
                xtype: 'combo',
                name: 'targetClazz',
                itemId: 'targetClazz',
                fieldLabel: '目标元素类型',
                valueField: 'value',
                displayField: 'display',
                allowBlank: true,
                hidden: true,
                editable: false,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'SBNodeRuntime',
                            display: 'SBomNode的节点'
                        },
                        {
                            value: 'SimplifyMaterialView',//pmvt,smvt,MMVT
                            display: 'PMVT/SMVT/MMVT'
                        }
                    ]
                },
            },
            {
                xtype: 'diy_selector',
                name: 'selector',
                itemId: 'selector',
                allowBlank: true,
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('jsonPath'),
                selectorType: 'jsonPathSelector',
                productViewConfigId: me.productViewConfigId,
                targetConfig: {
                    xtype: 'textarea',
                },
            },
            Ext.Object.merge({
                xtype: 'expressionfield',
                name: 'expression',
                itemId: 'expression',
                hidden: true,
                disabled: true,
                autoScroll: true,
                allowBlank: false,
                fieldLabel: i18n.getKey('expression'),
            }, me.contextTemplate),
            {
                xtype: 'hiddenfield',
                name: 'materialPath',
                itemId: 'materialPath',
                diySetValue: function (data) {
                    this.setValue(data);
                }
            },
            {
                xtype: 'location_mvt_gridcombo',
                name: 'materialViewTypeCode',
                itemId: 'materialViewTypeCode',
                fieldLabel: 'PMVT / SMVT / MMVT',
                displayField: 'code',
                valueField: 'code',
                editable: false,
                allowBlank: false,
                hidden: true,
                disabled: true,
                gotoConfigHandler: false,
                allMVTData: allMVTData,
                matchFieldWidth: false,
                tipInfo: '选择PMVT/SMVT/MMVT中的一个来生成多个PC',
                productConfigDesignId: me.productConfigDesignId,
                diyGetValue: function () {
                    return this.getSubmitValue()[0];
                },
                /**
                 * 取不到design信息，故只能手动组数据
                 */
                setInitialValue: function () {
                    var fieldSet = this.ownerCt;
                    this.setValue({
                        code: fieldSet.rawData.materialViewTypeCode,
                        materialPath: fieldSet.rawData.materialPath,
                    });
                },
                /**
                 * 这个方法目前只在设置表单值用到
                 * @param data
                 */
                diySetValue: function (data) {
                    console.log(data);
                    this.setInitialValue()
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var me = this;
                        var data = me.getArrayValue();
                        var material = me.ownerCt.getComponent('materialPath');
                        material.setValue(data.materialPath);
                    }
                }
            },
            {
                xtype: 'uxfieldset',
                name: 'filter',
                itemId: 'filter',
                title: '<font style="font-weight: bold">PC筛选规则</font>',
                hidden: true,
                disabled: true,
                extraButtons: {
                    toggleBtn: {
                        xtype: 'togglebutton',
                        text: '多',
                        itemId: 'switch',
                        switchHandler: function () {
                            var me = this;
                            if (me.value) {
                                me.value = false;
                            } else {
                                me.value = true;
                            }
                            me.toggleBGImage();
                            console.log(me.value);
                            var fieldSet = me.ownerCt.ownerCt;
                            var expressionDto = fieldSet.getComponent('expressionDto');
                            var toExpressionDto = fieldSet.getComponent('toExpressionDto');
                            var fromExpressionDto = fieldSet.getComponent('fromExpressionDto');
                            var displayInfo = me.ownerCt.getComponent('displayInfo');
                            var clazz = fieldSet.getComponent('clazz');
                            if (me.value) {
                                displayInfo.setValue('模式：区间范围');
                                clazz.setValue('com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter');
                            } else {
                                displayInfo.setValue('模式：自定义');
                                clazz.setValue('com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter');
                            }
                            expressionDto.setVisible(!me.value);
                            toExpressionDto.setVisible(me.value);
                            fromExpressionDto.setVisible(me.value);
                            expressionDto.setDisabled(me.value);
                            toExpressionDto.setDisabled(!me.value);
                            fromExpressionDto.setDisabled(!me.value);
                        },
                        setToggleValue: function () {
                            var me = this;
                            me.switchHandler();
                        },
                    },
                    displayInfo: {
                        xtype: 'displayfield',
                        itemId: 'displayInfo',
                        fieldStyle: {
                            color: 'red',
                            'font-weight': 'bold'
                        },
                        value: '模式：自定义表达式'
                    },
                    tipInfoBtn: {
                        hidden: false,
                        tooltip: '在根据mvt生成的一系列PC中，筛选出指定的一系列PC<br>' +
                            '注意：自定义表达式的返回值必须为数组',
                    }
                },
                getErrors: function () {
                    return '该配置所有配置项必须完备';
                },
                items: [
                    //com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter
                    //com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter
                    {
                        xtype: 'combo',
                        name: 'clazz',
                        itemId: 'clazz',
                        fieldLabel: i18n.getKey('clazz'),
                        hidden: true,
                        allowBlank: true,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter',
                        store: {
                            xtype: 'store',
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter',
                                    display: '自定义'
                                },
                                {
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter',
                                    display: '范围区间'
                                }
                            ]
                        },
                        diyGetValue: function () {
                            //默认是表达式类型
                            var me = this;
                            var data = me.getValue();
                            if (data) {
                                return data;
                            } else {
                                return 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter';
                            }
                        }
                    },
                    {
                        xtype: 'expression_textarea',
                        itemId: 'expressionDto',
                        name: 'expressionDto',
                        width: '100%',
                        fieldLabel: false,
                        contentAttributeStore: pcContextStore,
                    },
                    {
                        xtype: 'key_value_field',
                        width: 400,
                        name: 'fromExpressionDto',
                        itemId: 'fromExpressionDto',
                        fieldLabel: 'from',
                        hidden: true,
                        disabled: true,
                        isFormField: true,
                        allowBlank: false,
                        keyValueDTO: null,
                        valueType: 'Number',
                        returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                        key_to_condition_grid_config: {
                            winConfig: {
                                formConfig: {
                                    valueType: 'Number',
                                    selectType: 'NON',
                                }
                            },
                            contextStore: pcContextStore,
                        }
                    },
                    {
                        xtype: 'key_value_field',
                        width: 400,
                        name: 'toExpressionDto',
                        itemId: 'toExpressionDto',
                        fieldLabel: 'to',
                        hidden: true,
                        disabled: true,
                        isFormField: true,
                        allowBlank: false,
                        keyValueDTO: null,
                        valueType: 'Number',
                        returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                        key_to_condition_grid_config: {
                            winConfig: {
                                formConfig: {
                                    valueType: 'Number',
                                    selectType: 'NON',
                                }
                            },
                            contextStore: pcContextStore,
                        }
                    }
                ],
                diyGetValue: function () {
                    //转换出对应的数据
                    var data = this.getValue();
                    if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter') {
                        var controller = Ext.create('CGP.common.condition.controller.Controller');
                        data.expression = controller.conditionDTOToDomain('expression', data.expressionDto, 'Array');
                    } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter') {
                        var conditionv2 = Ext.create('CGP.common.conditionv2.controller.MainController', {
                            contextStore: Ext.data.StoreManager.get('contentAttributeStore')
                        });
                        data.fromExpression = conditionv2.builderController(data.fromExpressionDto).generate();
                        data.toExpression = conditionv2.builderController(data.toExpressionDto).generate();
                    }
                    return data;
                },
                diySetValue: function (data) {
                    this.setValue(data);
                    if (data?.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter') {

                    } else if (data?.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter') {
                        var toggleBtn = this.legend.getComponent('switch');
                        toggleBtn.setToggleValue();
                    }
                }
            },
            {
                xtype: 'collection_gridfield',
                name: 'collection',
                itemId: 'collection',
                fieldLabel: i18n.getKey('PC组合列表'),
                hidden: true,
                disabled: true,
                allowBlank: false,
                allMVTData: allMVTData,
                pcContextStore: pcContextStore,
            },
        ];
        me.callParent();
    }
})





