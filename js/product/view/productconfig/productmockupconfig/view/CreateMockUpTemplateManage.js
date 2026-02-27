/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.LocationMVTGridCombo',
    'CGP.common.conditionv2.view.KeyToConditionGrid',
    'CGP.materialviewtype.store.PcsPlaceholder',
    'CGP.product.view.productconfig.productmockupconfig.view.CreateValueExField',
    'CGP.pagecontentschemav3.view.TagsField'
])
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTemplateManage', {
    extend: 'Ext.window.Window',
    alias: 'widget.create_mockup_template_manage',
    title: i18n.getKey('mockup管理'),
    width: 900,
    maxHeight: 750,
    layout: 'fit',
    pageType: 'IMAGE', // 'IMAGE' / 'MASK' / 'COLOR',
    modal: true,
    constrain: true,
    readOnly: false,
    autoScroll: true,
    data: null,
    index: null,
    store: null,
    topForm: null,
    productId: null,
    originalId: null,
    imageWidth: null,
    imageHeight: null,
    girdItemCode: null,
    productConfigDesignId: null,
    mockupGenerateConfigId: null,
    setFormVisible: function () {
        var me = this,
            {pageType} = me,
            formGather = ['IMAGE', 'MASK', 'COLOR'];

        formGather.forEach(item => {
            const form = me.getComponent(item);
            form.setVisible(item === pageType);
        })
    },
    setFormComponent: function () {
        var me = this,
            {pageType, data, store, productId, mockupGenerateConfigId, productConfigDesignId, topForm} = me,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            contextData = JSBuildProductContentData(productId, 'args.context'),
            contextStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
                storeId: 'contextStore',
                data: contextData
            }),
            //获取三种mvt,全部数据
            url = adminPath + `api/materialMvts/productConfigDesign/${productConfigDesignId}/getAllMvt`,
            allMVTData = controller.getQuery(url),
            storePcOperators = Ext.create("Ext.data.Store", {
                fields: [
                    {
                        name: 'id',
                        type: 'string',
                    },
                    {
                        name: 'clazz',
                        type: 'string',
                    },
                    {
                        name: 'sequence',
                        type: 'int',
                    },
                    {
                        name: 'tags',
                        type: 'array',
                    },
                    {
                        name: 'operator',
                        type: 'string',
                    },
                    {
                        name: 'selector',
                        type: 'string',
                    },
                    {
                        name: 'fieldName',
                        type: 'string',
                    },
                    {
                        name: 'fieldValue',
                        type: 'string',
                    },
                ],
                proxy: {
                    type: 'pagingmemory',
                    data: []
                },
                sorters: [
                    {
                        "property": "sequence",
                        "direction": "ASC"
                    }
                ],
                data: []
            }),
            formGather = {
                IMAGE: function () {
                    return {
                        xtype: 'errorstrickform',
                        itemId: 'IMAGE',
                        defaults: {
                            margin: '10 25 5 25',
                            width: 350,
                            allowBlank: false,
                        },
                        diyGetValue: function () {
                            var me = this,
                                result = {},
                                items = me.items.items;

                            items.forEach(item => {
                                const {name, itemId, disabled} = item;
                                if (name && !disabled) {
                                    result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                }
                            })

                            return result;
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('id'),
                                hidden: true,
                                allowBlank: true,
                                name: '_id',
                                itemId: '_id',
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('mockupGenerateConfigId'),
                                hidden: true,
                                name: 'mockupGenerateConfigId',
                                itemId: 'mockupGenerateConfigId',
                                allowBlank: true,
                                value: mockupGenerateConfigId
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('clazz'),
                                name: 'clazz',
                                itemId: 'clazz',
                                hidden: true,
                                diySetValue: function () {
                                    const me = this,
                                        typeGather = {
                                            IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                                            MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                                            COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
                                        }
                                    me.setValue(typeGather[pageType])
                                },
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('图层'),
                                name: 'code',
                                itemId: 'code'
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('图层类型'),
                                name: 'type',
                                itemId: 'type',
                            },
                            {
                                xtype: 'radiogroup',
                                width: 400,
                                itemId: 'conditionType',
                                fieldLabel: i18n.getKey('显示条件类型'),
                                allowBlank: false,
                                items: [
                                    {
                                        boxLabel: '默认值',
                                        name: 'isDefaults',
                                        inputValue: true,
                                        checked: true
                                    },
                                    {
                                        boxLabel: '自定义条件',
                                        name: 'isDefaults',
                                        inputValue: false,
                                    },
                                ],
                                listeners: {
                                    change: function (comp, newValue) {
                                        var form = comp.ownerCt,
                                            {isDefaults} = newValue,
                                            valueGather = [
                                                {
                                                    compName: 'isVisible',
                                                    visible: isDefaults,
                                                    disabled: !isDefaults
                                                },
                                                {
                                                    compName: 'conditionDTO',
                                                    visible: !isDefaults,
                                                    disabled: isDefaults
                                                },
                                            ];

                                        valueGather.forEach(item => {
                                            var {compName, visible, disabled} = item,
                                                comp = form.getComponent(compName);

                                            comp.setVisible(visible);
                                            comp.setDisabled(disabled);
                                        })
                                    }
                                }
                            },
                            {
                                xtype: 'radiogroup',
                                width: 400,
                                itemId: 'isVisible',
                                fieldLabel: i18n.getKey('执行默认值'),
                                allowBlank: false,
                                items: [
                                    {
                                        boxLabel: '显示',
                                        itemId: 'show',
                                        name: 'isVisible',
                                        inputValue: true,
                                        checked: true
                                    },
                                    {
                                        boxLabel: '隐藏',
                                        itemId: 'hide',
                                        name: 'isVisible',
                                        inputValue: false,
                                    },
                                ],
                            },
                            {
                                xtype: 'key_to_condition_grid',
                                width: 700,
                                name: 'conditionDTO',
                                itemId: 'conditionDTO',
                                fieldLabel: i18n.getKey('执行条件'),
                                allowBlank: true,
                                hidden: true,
                                disabled: true,
                                returnType: 'ExpressionDto',
                                defaultReturnValue: {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": false
                                        }
                                    },
                                    "condition": null
                                },
                                winConfig: {
                                    formConfig: {
                                        selectType: 'NON',
                                        valueType: 'Boolean',
                                        outputValueFieldConfig: {
                                            initBaseConfig: {
                                                clazzReadOnly: false,
                                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                                defaultValueType: 'Boolean',
                                                valueTypeReadOnly: true,
                                            },
                                        },//输出值的组件配置
                                    }
                                },
                                contextStore: contextStore,
                                setCompStyle: function () {
                                    var me = this,
                                        form = me.ownerCt,
                                        conditionType = form.getComponent('conditionType'),
                                        isVisible = form.getComponent('isVisible');

                                    me.setDisabled(false);
                                    me.setVisible(true);
                                    isVisible.setDisabled(true);
                                    isVisible.setVisible(false);
                                    conditionType.setValue({
                                        isDefaults: false
                                    })
                                },
                                diySetValue: function (data) {
                                    var me = this;

                                    try {
                                        if (data && data.function) {
                                            var baseBom = data.function.paragraph['P1'];
                                            me.setBaseBom(baseBom);
                                            me.setCompStyle();
                                        }
                                    } catch (e) {
                                        console.log(e)
                                    }
                                },
                            },
                            {
                                xtype: 'textfield',
                                name: 'condition',
                                itemId: 'condition',
                                allowBlank: true,
                                hidden: true,
                                getDefaultValue: function (boolean) {
                                    return {
                                        "clazz": "com.qpp.cgp.expression.Expression",
                                        "resultType": "Boolean",
                                        "expressionEngine": "JavaScript",
                                        "inputs": [],
                                        "expression": `function expression(args) {  if(true){return (${boolean});}};`
                                    }
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        formCfg = me.ownerCt,
                                        isVisibleComp = formCfg.getComponent('isVisible'),
                                        condition = formCfg.getComponent('conditionDTO'),
                                        isVisibleCompValue = isVisibleComp.getValue(),
                                        isVisible = condition.isVisible(),
                                        data = condition.diyGetValue();

                                    if (isVisible) {
                                        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                            contextStore: contextStore
                                        });

                                        var controller = conditionController.builderController(data);

                                        data = controller.generate();
                                    } else {
                                        data = me.getDefaultValue(isVisibleCompValue['isVisible']);
                                    }

                                    return data;
                                },
                                diySetValue: function (data) {
                                    var me = this,
                                        form = me.ownerCt,
                                        conditionDTO = form.getComponent('conditionDTO'),
                                        isVisible = form.getComponent('isVisible'),
                                        expression = data?.expression;

                                    me.originalData = data;

                                    try {
                                        var cleanedStr = expression?.match(/return\s+([^;]+);/g),
                                            result = cleanedStr[0].replace(/return\s+([^;]+);/, '$1').trim();

                                        if (['(false)', 'false'].includes(result)) {
                                            isVisible.setValue({
                                                isVisible: false
                                            })
                                        } else if (['(true)', 'true'].includes(result)) {
                                            isVisible.setValue({
                                                isVisible: true
                                            })
                                        } else {
                                            data && conditionDTO.setVisible(true);
                                        }
                                    } catch (e) {
                                        data && conditionDTO.setVisible(true);
                                    }

                                },
                                fieldLabel: i18n.getKey('conditionDTO'),
                            },
                            {
                                xtype: 'fieldcontainer',
                                itemId: 'imageSource',
                                name: 'imageSource',
                                width: '90%',
                                margin: '10 20 10 20',
                                defaults: {
                                    margin: '20 0 5 10',
                                    width: 350,
                                    allowBlank: false,
                                },
                                diySetValue: function (data) {
                                    const me = this,
                                        items = me.items.items;

                                    if (data) {
                                        items.forEach(item => {
                                            const {itemId, name} = item;
                                            if (name) {
                                                item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                                            }
                                        })
                                    }
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        items = me.items.items,
                                        result = {};

                                    items.forEach(item => {
                                        const {itemId, name, disabled} = item;
                                        if (name && !disabled) {
                                            result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue()
                                        }
                                    });

                                    result['pcView'] = "Mock-Up";
                                    return result;
                                },
                                items: [
                                    {
                                        xtype: 'splitbar',
                                        itemId: 'splitbar',
                                        width: '100%',
                                        margin: 0,
                                        items: [
                                            {
                                                xtype: 'displayfield',
                                                width: 120,
                                                itemId: 'title',
                                                value: JSCreateFont('green', true, '获取目标PCI', 15)
                                            },
                                            {
                                                xtype: 'radiogroup',
                                                width: 300,
                                                itemId: 'radioGroup',
                                                items: [
                                                    {
                                                        boxLabel: 'MVT选取',
                                                        name: 'mvtSelect',
                                                        inputValue: 'mvt',
                                                        checked: true
                                                    },
                                                    {
                                                        boxLabel: 'MVT group选取',
                                                        name: 'mvtSelect',
                                                        inputValue: 'mvtGroupCode',
                                                    },
                                                ],
                                                listeners: {
                                                    change: function (radioGroup, newValue, oldValue) {
                                                        const fieldcontainer = radioGroup.ownerCt.ownerCt,
                                                            mvtSelect = newValue['mvtSelect'],
                                                            mvt = fieldcontainer.getComponent('mvtCode'),
                                                            materialPath = fieldcontainer.getComponent('materialPath'),
                                                            mvtGroupCode = fieldcontainer.getComponent('mvtGroupCode');

                                                        mvt.setVisible(mvtSelect === 'mvt');
                                                        mvt.setDisabled(mvtSelect !== 'mvt');
                                                        materialPath.setDisabled(mvtSelect !== 'mvt');
                                                        mvtGroupCode.setVisible(mvtSelect === 'mvtGroupCode');
                                                        mvtGroupCode.setDisabled(mvtSelect !== 'mvtGroupCode');
                                                    }
                                                }
                                            },
                                            {
                                                xtype: 'displayfield',
                                                margin: '0 0 0 10',
                                                value: i18n.getKey('PC数据处理:'),
                                            },
                                            {
                                                xtype: 'togglebutton',
                                                itemId: 'disabledBtn',
                                                margin: 0,
                                                tooltip: '关闭',
                                                isUsable: true,//初始化时，是否是禁用
                                                handler: function (btn) {
                                                    var tooltip = btn.value ? '开启' : '关闭',
                                                        fieldcontainer = btn.ownerCt.ownerCt,
                                                        pcOperators = fieldcontainer.getComponent('pcOperators');

                                                    btn.setTooltip(tooltip);
                                                    pcOperators.setVisible(btn.value);
                                                    pcOperators.setDisabled(!btn.value);
                                                }
                                            }
                                        ],
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('clazz'),
                                        hidden: true,
                                        name: 'clazz',
                                        itemId: 'clazz',
                                        value: 'com.qpp.cgp.domain.image.generate.SinglePCGenerateConfig'
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('materialPath'),
                                        hidden: true,
                                        allowBlank: true,
                                        name: 'materialPath',
                                        itemId: 'materialPath',
                                    },
                                    {
                                        xtype: 'location_mvt_gridcombo',
                                        editable: false,
                                        haveReset: true,
                                        allowBlank: false,
                                        fieldLabel: i18n.getKey('PMVT/MMVT'),
                                        name: 'mvtCode',
                                        itemId: 'mvtCode',
                                        allMVTData: allMVTData,
                                        displayField: 'name',
                                        productConfigDesignId: productConfigDesignId,
                                        valueField: 'code',
                                        filterSingleCode: function (key, data, code) {
                                            var result = null;

                                            data.forEach(item => {
                                                if (item[key] === code) {
                                                    result = item
                                                }
                                            })
                                            return result;
                                        },
                                        diySetValue: function (code) {
                                            var me = this,
                                                form = me.ownerCt,
                                                materialPathForm = form.getComponent('materialPath'),
                                                materialPath = materialPathForm.getValue(),
                                                productConfigDesignId = me.productConfigDesignId,
                                                filter = [
                                                    {
                                                        name: "code",
                                                        type: "string",
                                                        operator: "exactMatch",
                                                        value: code
                                                    },
                                                    {
                                                        name: "productConfigDesignId",
                                                        type: "number",
                                                        value: productConfigDesignId
                                                    },
                                                ];

                                            if (materialPath) {
                                                filter.push({
                                                    name: "materialPath",
                                                    type: "string",
                                                    value: materialPath
                                                })
                                            }
                                            var infoUrl = adminPath + 'api/productMaterialViewTypes?page=1&limit=25&filter=' + Ext.JSON.encode(filter);

                                            JSAjaxRequest(infoUrl, 'GET', true, null, false, function (require, success, response) {
                                                if (success) {
                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                    var data = null;
                                                    if (responseText.data) {
                                                        data = responseText?.data?.content || responseText?.data;
                                                    }

                                                    me.setValue(me.filterSingleCode('code', Ext.Array.merge(data, allMVTData), code));
                                                }
                                            })
                                        },
                                        listeners: {
                                            change: function (comp, newValue) {
                                                var form = comp.ownerCt,
                                                    materialPathComp = form.getComponent('materialPath');

                                                if (newValue) {
                                                    var value = Object.values(newValue)[0];

                                                    materialPathComp.setValue(value ? value['materialPath'] : '');
                                                }
                                            }
                                        },
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('mvtGroup'),
                                        allowBlank: true,
                                        name: 'mvtGroupCode',
                                        itemId: 'mvtGroupCode',
                                        diySetValue: function (data) {
                                            var me = this,
                                                imageSource = me.ownerCt,
                                                splitbar = imageSource.getComponent('splitbar'),
                                                radioGroup = splitbar.getComponent('radioGroup');

                                            if (data) {
                                                radioGroup.setValue({
                                                    mvtSelect: 'mvtGroupCode'
                                                })
                                            }
                                            me.setValue(data);
                                        },
                                        hidden: true,
                                        disabled: true,
                                    },
                                    {
                                        xtype: 'numberfield',
                                        hideTrigger: true,
                                        fieldLabel: i18n.getKey('PCI索引'),
                                        name: 'pcSeqNo',
                                        itemId: 'pcSeqNo',
                                        value: 1
                                    },
                                    {
                                        xtype: 'fieldcontainer',
                                        itemId: 'pcScale',
                                        name: 'pcScale',
                                        width: '90%',
                                        layout: 'hbox',
                                        diySetValue: function (data) {
                                            var me = this,
                                                pcScale = me.getComponent('pcScale');

                                            pcScale.diySetValue(data);
                                        },
                                        diyGetValue: function () {
                                            var me = this,
                                                pcScale = me.getComponent('pcScale'),
                                                result = pcScale.diyGetValue();

                                            return result;
                                        },
                                        items: [
                                            {
                                                xtype: 'numberfield',
                                                fieldLabel: i18n.getKey('DPI'),
                                                name: 'pcScale',
                                                itemId: 'pcScale',
                                                value: 72,
                                                width: 350,
                                                tipInfo: '图片放大比例',
                                                diyGetValue: function () {
                                                    var me = this,
                                                        value = +me.getValue();
                                                    return +((value * 100) / 7200).toFixed(2);
                                                },
                                                diySetValue: function (data) {
                                                    var me = this;
                                                    me.setValue(+((data * 100) * 0.72).toFixed(2));
                                                }
                                            },
                                            {
                                                xtype: 'atag_displayfield',
                                                name: 'pcScaleText',
                                                itemId: 'pcScaleText',
                                                margin: '0 0 0 10',
                                                value: '计算最佳值',
                                                tooltip: '公式: Math.sqrt((占位符宽*高) / (PC宽*高))',
                                                clickHandler: function () {
                                                    var me = this,
                                                        fieldcontainer = me.ownerCt,
                                                        imageSource = fieldcontainer.ownerCt,
                                                        pcScale = fieldcontainer.getComponent('pcScale'),
                                                        mvtCodeComp = imageSource.getComponent('mvtCode'),
                                                        mvtGroupCode = imageSource.getComponent('mvtGroupCode'),
                                                        isMvtCode = !mvtCodeComp.hidden,
                                                        mvtValue = mvtCodeComp.getValue(),
                                                        mvtGroupValue = mvtGroupCode?.getValue();

                                                    if (!Ext.Object.isEmpty(mvtValue) || mvtGroupValue) {
                                                        var {imageHeight, imageWidth} = data,
                                                            placeholder = {
                                                                placeholderWidth: imageWidth,
                                                                placeholderHeight: imageHeight,
                                                                productConfigMockupId: mockupGenerateConfigId
                                                            };


                                                        if (isMvtCode && !Ext.Object.isEmpty(mvtValue)) {
                                                            var mvtCode = Object.values(mvtValue)[0]?.code,
                                                                mvtObject = mvtValue[mvtCode],
                                                                mvtId = mvtObject['_id'],
                                                                mvtClazz = mvtObject['clazz'],
                                                                mvtClazzGather = {
                                                                    "com.qpp.cgp.domain.bom.ProductMaterialViewType": function () {
                                                                        placeholder['mvtId'] = mvtId;
                                                                    },
                                                                    "com.qpp.cgp.domain.bom.MaterialMvt": function () {
                                                                        placeholder['mvtId'] = mvtId;
                                                                    },
                                                                },
                                                                mvtType = mvtClazzGather[mvtClazz];

                                                            mvtType();
                                                        } else {
                                                            placeholder['mvtGroupCode'] = mvtGroupValue;
                                                        }

                                                        controller.createGetOptimumValueWin(placeholder, function (value) {
                                                            pcScale.diySetValue(value);
                                                        });
                                                    } else {
                                                        Ext.Msg.alert('提示', '请选择PMVT/MMVT!');
                                                    }
                                                },
                                            }
                                        ]
                                    },
                                    {
                                        xtype: 'combo',
                                        name: 'format',
                                        itemId: 'format',
                                        editable: false,
                                        haveReset: true,
                                        allowBlank: true,
                                        fieldLabel: i18n.getKey('Format'),
                                        tipInfo: '文件输入格式',
                                        margin: '20 10 5 10',
                                        store: {
                                            fields: ['value', 'key'],
                                            data: [
                                                {
                                                    value: 'SVG',
                                                    key: 'SVG'
                                                },
                                                {
                                                    value: 'PNG',
                                                    key: 'PNG'
                                                },
                                                {
                                                    value: 'PDF',
                                                    key: 'PDF'
                                                },
                                            ]
                                        },
                                        displayField: 'value',
                                        valueField: 'key',
                                    },
                                    {
                                        xtype: 'gridfieldwithcrudv2',
                                        itemId: 'pcOperators',
                                        name: 'pcOperators',
                                        fieldLabel: i18n.getKey('PC数据处理'),
                                        width: 700,
                                        maxHeight: 400,
                                        hidden: true,
                                        disabled: true,
                                        diySetValue: function (data) {
                                            var me = this,
                                                imageSource = me.ownerCt,
                                                store = me.store,
                                                splitbar = imageSource.getComponent('splitbar'),
                                                disabledBtn = splitbar.getComponent('disabledBtn');

                                            if (!!data?.length) {
                                                disabledBtn.isUsable = false;
                                                disabledBtn.setValueAndImage(true);
                                                disabledBtn.handler(disabledBtn);
                                                store.proxy.data = controller.getSetStoreDataId(data);
                                            }
                                            store.load();
                                        },
                                        store: storePcOperators,
                                        hideLabel: true,
                                        actionEditHidden: true,
                                        actionRemoveHidden: true,
                                        getMvtId: function () {
                                            var me = this,
                                                pcOperators = me.ownerCt,
                                                mvtCodeComp = pcOperators.getComponent('mvtCode'),
                                                mvtCodeValue = mvtCodeComp.getValue(),
                                                isDisabled = mvtCodeComp.disabled,
                                                mvtId = Ext.Object.isEmpty(mvtCodeValue) ? '' : Object.values(mvtCodeValue)[0]['_id'];

                                            return isDisabled ? null : mvtId;
                                        },
                                        gridConfig: {
                                            store: storePcOperators,
                                            tbar: {
                                                hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                                btnCreate: {
                                                    handler: function (btn) {
                                                        var grid = btn.ownerCt.ownerCt,
                                                            pcOperators = grid.ownerCt,
                                                            mvtId = pcOperators.getMvtId(),
                                                            storeData = grid.store.proxy.data,
                                                            cloneData = Ext.clone(storeData);

                                                        controller.createEditPCOperatorsWin(null, mvtId, function (data, win) {
                                                            var isUnique = controller.checkFieldUnique(cloneData, data, 'sequence');
                                                            if (isUnique) {
                                                                storeData.push(data)
                                                                grid.store.load();
                                                                win.close();
                                                            } else {
                                                                Ext.Msg.alert('提示', '执行序号已存在,请修改执行序号!')
                                                            }
                                                        });
                                                    }
                                                },
                                                btnDelete: {
                                                    handler: function (btn) {
                                                        var grid = btn.ownerCt.ownerCt,
                                                            selectedRecord = grid.getSelectionModel().getSelection();

                                                        if (selectedRecord.length) {
                                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                                                                if (selector === 'yes') {
                                                                    selectedRecord.forEach(item => {
                                                                        var id = item.get('id'),
                                                                            // 找到他在数组中的位置
                                                                            index = grid.store.proxy.data.findIndex(user => user.id === id);

                                                                        grid.store.proxy.data.splice(index, 1);
                                                                        grid.store.load();
                                                                    })
                                                                }
                                                            })
                                                        } else {
                                                            Ext.Msg.alert('提示', '请选择需选择的数据!');
                                                        }
                                                    }
                                                }
                                            },
                                            selModel: {
                                                mode: 'SIMPLE',
                                                selType: 'checkboxmodel', //显示grid多选框
                                            },
                                            columns: [
                                                {
                                                    xtype: 'actioncolumn',
                                                    width: 60,
                                                    sortable: false,
                                                    resizable: false,
                                                    menuDisabled: true,
                                                    items: [
                                                        {
                                                            iconCls: 'icon_edit icon_margin',
                                                            tooltip: 'Edit',
                                                            handler: function (view, rowIndex, colIndex, dom, event, record) {
                                                                var store = view.getStore(),
                                                                    id = record.get('id'),
                                                                    grid = view.ownerCt,
                                                                    pcOperators = grid.ownerCt,
                                                                    mvtId = pcOperators.getMvtId(),
                                                                    storeData = grid.store.proxy.data,
                                                                    cloneData = Ext.clone(storeData),
                                                                    index = store.proxy.data.findIndex(user => user.id === id);

                                                                controller.createEditPCOperatorsWin(record.data, mvtId, function (data, win) {
                                                                    cloneData.splice(index, 1);
                                                                    var isUnique = controller.checkFieldUnique(cloneData, data, 'sequence');

                                                                    if (isUnique) {
                                                                        storeData.splice(index, 1, data);
                                                                        store.load();
                                                                        win.close();
                                                                    } else {
                                                                        Ext.Msg.alert('提示', '执行序号已存在,请修改执行序号!')
                                                                    }
                                                                });
                                                            }
                                                        },
                                                        {
                                                            iconCls: 'icon_remove icon_margin',
                                                            tooltip: 'Remove',
                                                            handler: function (view, rowIndex, colIndex, dom, event, record) {
                                                                var store = view.getStore(),
                                                                    id = record.get('id'),
                                                                    index = store.proxy.data.findIndex(user => user.id === id);

                                                                Ext.Msg.confirm(i18n.getKey('提示'), i18n.getKey('是否删除该数据!'), function (selector) {
                                                                    if (selector === 'yes') {
                                                                        store.proxy.data.splice(index, 1);
                                                                        store.load();
                                                                    }
                                                                })
                                                            }
                                                        }
                                                    ]
                                                },
                                                /*{
                                                    text: i18n.getKey('id'),
                                                    dataIndex: 'id',
                                                    tdCls: 'vertical-middle',
                                                    align: 'center',
                                                    sortable: true,
                                                    width: 120,
                                                },*/
                                                {
                                                    text: i18n.getKey('执行序号'),
                                                    dataIndex: 'sequence',
                                                    align: 'center',
                                                    sortable: true,
                                                    width: 120,
                                                    renderer: function (value, metadata) {
                                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                                        return value;
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('PC处理策略'),
                                                    dataIndex: 'clazz',
                                                    align: 'center',
                                                    sortable: true,
                                                    width: 150,
                                                    renderer: function (value, metadata) {
                                                        var clazzGather = {
                                                                'com.qpp.cgp.domain.image.generate.PcTagOperator': 'Tag过滤',
                                                                'com.qpp.cgp.domain.image.generate.JsonFilterOperator': 'Json过滤',
                                                            },
                                                            newValue = clazzGather[value];
                                                        metadata.tdAttr = 'data-qtip="' + newValue + '"';
                                                        return newValue;
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('处理数据'),
                                                    dataIndex: 'clazz',
                                                    sortable: true,
                                                    flex: 1,
                                                    renderer: function (value, metadata, record) {
                                                        var clazzGather = {
                                                            'com.qpp.cgp.domain.image.generate.PcTagOperator': function () {
                                                                var tags = record.get('tags');
                                                                metadata.tdAttr = 'data-qtip ="' + tags.join(',\n') + '"';

                                                                return tags.join(',<br>');
                                                            },
                                                            'com.qpp.cgp.domain.image.generate.JsonFilterOperator': function () {
                                                                var array = ['selector', 'operator', 'fieldName', 'fieldValue'],
                                                                    result = [];

                                                                array.forEach(item => {
                                                                    var data = record.get(item),
                                                                        object = {
                                                                            title: item,
                                                                            value: data
                                                                        }
                                                                    data && result.push(object);
                                                                })
                                                                return JSCreateHTMLTable(result, 'left');
                                                            },
                                                        }

                                                        return clazzGather[value]();
                                                    }
                                                }
                                            ],
                                        },
                                    }
                                ]
                            },
                            {
                                xtype: 'fieldcontainer',
                                itemId: 'imagePipeline',
                                name: 'imagePipeline',
                                width: '90%',
                                margin: '10 20 10 20',
                                diySetValue: function (data) {
                                    if (data) {
                                        const me = this,
                                            splitbar = me.getComponent('splitbar'),
                                            cut = me.getComponent('cut'),
                                            {stages, dpi} = data,
                                            rotate = me.getComponent('rotate');

                                        stages.forEach(item => {
                                            const clazz = item['clazz'],
                                                isCut = (clazz === "com.qpp.cgp.domain.image.pipeline.process.Crop");
                                            item['dpi'] = dpi;
                                            isCut ? cut.diySetValue(item) : rotate.diySetValue(item);
                                            splitbar.setShowBtn(clazz);
                                        })
                                    }
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        items = me.items.items,
                                        stages = [],
                                        dpi = null,
                                        result = {
                                            clazz: "com.qpp.cgp.domain.image.pipeline.ImagePipelineConfig",
                                        }

                                    items.forEach(item => {
                                        const {itemId, name} = item,
                                            value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                        if (name) {
                                            if (name === 'cut') {
                                                dpi = value?.dpi
                                            }
                                            value && stages.push(value);
                                        }
                                    });

                                    dpi && (result['dpi'] = dpi);
                                    stages && (result['stages'] = stages);
                                    return result
                                },
                                items: [
                                    {
                                        xtype: 'splitbar',
                                        itemId: 'splitbar',
                                        width: '100%',
                                        margin: 0,
                                        setShowBtn: function (clazz) {
                                            var me = this,
                                                imagePipeline = me.ownerCt,
                                                cut = imagePipeline.getComponent('cut'),
                                                rotate = imagePipeline.getComponent('rotate'),
                                                clazzType = clazz === "com.qpp.cgp.domain.image.pipeline.process.Crop",
                                                cutContainer = me.getComponent('cutContainer'),
                                                cutBtn = cutContainer.getComponent('cut'),
                                                rotateContainer = me.getComponent('rotateContainer'),
                                                rotateBtn = rotateContainer.getComponent('rotate');

                                            clazzType ? cut.setVisible(clazzType) : rotate.setVisible(!clazzType);
                                            clazzType ? cut.setDisabled(!clazzType) : rotate.setDisabled(clazzType);
                                            clazzType ? cutBtn.setValueAndImage(clazzType) : rotateBtn.setValueAndImage(!clazzType);
                                        },
                                        items: [
                                            {
                                                xtype: 'displayfield',
                                                width: 120,
                                                itemId: 'title',
                                                value: JSCreateFont('green', true, '图片操作', 15)
                                            },
                                            {
                                                xtype: 'fieldcontainer',
                                                itemId: 'cutContainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        width: 25,
                                                        margin: '3 5 0 0',
                                                        fieldLabel: i18n.getKey('裁切'),
                                                    },
                                                    {
                                                        xtype: 'togglebutton',
                                                        itemId: 'cut',
                                                        value: false,
                                                        handler: function (btn) {
                                                            const fieldcontainer = btn.ownerCt.ownerCt.ownerCt,
                                                                cut = fieldcontainer.getComponent('cut');
                                                            cut.setVisible(btn.value);
                                                            cut.setDisabled(!btn.value);
                                                        },
                                                    },
                                                ]
                                            },
                                            {
                                                xtype: 'fieldcontainer',
                                                itemId: 'rotateContainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        width: 25,
                                                        margin: '3 5 0 0',
                                                        fieldLabel: i18n.getKey('旋转'),
                                                    },
                                                    {
                                                        xtype: 'togglebutton',
                                                        itemId: 'rotate',
                                                        value: false,
                                                        handler: function (btn) {
                                                            const fieldcontainer = btn.ownerCt.ownerCt.ownerCt,
                                                                rotate = fieldcontainer.getComponent('rotate');
                                                            rotate.setVisible(btn.value);
                                                            rotate.setDisabled(!btn.value);
                                                        },
                                                    },
                                                ]
                                            },
                                            {
                                                xtype: 'atag_displayfield',
                                                itemId: 'test',
                                                width: 120,
                                                margin: '0 0 0 20',
                                                value: JSCreateHyperLink('测试'),
                                                tooltip: '测试',
                                                hidden: me.readOnly,
                                                clickHandler: function (btn) {
                                                    var imagePipeline = btn.ownerCt.ownerCt,
                                                        form = imagePipeline.ownerCt,
                                                        imageSource = form.getComponent('imageSource'),
                                                        mvtGroupCode = imageSource.getComponent('mvtGroupCode'),
                                                        mvtCode = imageSource.getComponent('mvtCode'),
                                                        mvtValue = mvtCode.getValue();

                                                    /*if (mvtValue) {
                                                        var mvtId = Object.values(mvtValue)[0]['_id'],
                                                            mvtGroupValue = mvtGroupCode?.getValue(),
                                                            mvtResult = mvtId || mvtGroupValue
        
                                                        Ext.create('Ext.window.Window', {
                                                            layout: 'fit',
                                                            modal: true,
                                                            constrain: true,
                                                            title: i18n.getKey('选择图片模板'),
                                                            items: [
                                                                {
                                                                    xtype: 'errorstrickform',
                                                                    itemId: 'form',
                                                                    defaults: {
                                                                        margin: '10 25 5 25',
                                                                    },
                                                                    layout: 'fit',
                                                                    items: [
                                                                        {
                                                                            xtype: 'fileuploadv2',
                                                                            width: 450,
                                                                            fieldLabel: i18n.getKey('图片文件'),
                                                                            name: 'imageUrl',
                                                                            itemId: 'imageUrl',
                                                                            editable: false,
                                                                            allowBlank: true,
                                                                            isShowImage: false,
                                                                            formFileName: 'file',
                                                                        }
                                                                    ]
                                                                },
                                                            ],
                                                            bbar: {
                                                                xtype: 'bottomtoolbar',
                                                                saveBtnCfg: {
                                                                    handler: function (btn) {
                                                                        var value = me.getValue(),
                                                                            templateCode = topForm.getTemplateCode(),
                                                                            outputFormat = topForm.getOutputFormat(),
                                                                            {imagePipeline, type, code} = value,
                                                                            {stages} = imagePipeline,
                                                                            win = btn.ownerCt.ownerCt,
                                                                            form = win.getComponent('form'),
                                                                            imageUrl = form.getComponent('imageUrl').getValue(),
                                                                            url = mockupPath + 'api/mockup/render',
                                                                            result = {
                                                                                "templateCode": templateCode,
                                                                                "outputFormat": outputFormat,
                                                                                "layerProcessParams": [
                                                                                    {
                                                                                        "code": code,
                                                                                        "type": type,
                                                                                        "imageUrl": imageUrl,
                                                                                        "imagePipeline": controller.disposeStages(stages)
                                                                                    },
                                                                                ],
                                                                            }
        
                                                                        if (form.isValid()) {
                                                                            JSAjaxRequest(url, 'POST', true, result, '上传成功', function (require, success, response) {
                                                                                if (success) {
                                                                                    var responseText = Ext.JSON.decode(response.responseText);
                                                                                    if (responseText.success) {
                                                                                        var data = responseText.data;
                                                                                        window.open(data['fileUrl']);
                                                                                        win.close();
                                                                                    }
                                                                                }
                                                                            }, true);
                                                                        }
                                                                    }
                                                                }
                                                            },
                                                        }).show();
                                                    } else {
                                                        Ext.Msg.alert('提示', '请选择PMVT/MMVT!');
                                                    }*/

                                                    Ext.create('Ext.window.Window', {
                                                        layout: 'fit',
                                                        modal: true,
                                                        constrain: true,
                                                        title: i18n.getKey('选择图片模板'),
                                                        items: [
                                                            {
                                                                xtype: 'errorstrickform',
                                                                itemId: 'form',
                                                                defaults: {
                                                                    margin: '10 25 5 25',
                                                                },
                                                                layout: 'fit',
                                                                items: [
                                                                    {
                                                                        xtype: 'fileuploadv2',
                                                                        width: 450,
                                                                        fieldLabel: i18n.getKey('图片文件'),
                                                                        name: 'imageUrl',
                                                                        itemId: 'imageUrl',
                                                                        editable: false,
                                                                        allowBlank: true,
                                                                        isShowImage: false,
                                                                        formFileName: 'file',
                                                                    }
                                                                ]
                                                            },
                                                        ],
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                handler: function (btn) {
                                                                    var value = me.getValue(),
                                                                        templateCode = topForm.getTemplateCode(),
                                                                        outputFormat = topForm.getOutputFormat(),
                                                                        {imagePipeline, type, code} = value,
                                                                        {stages} = imagePipeline,
                                                                        win = btn.ownerCt.ownerCt,
                                                                        form = win.getComponent('form'),
                                                                        imageUrl = form.getComponent('imageUrl').getValue(),
                                                                        url = mockupPath + 'api/mockup/render',
                                                                        result = {
                                                                            "templateCode": templateCode,
                                                                            "outputFormat": outputFormat,
                                                                            "layerProcessParams": [
                                                                                {
                                                                                    "code": code,
                                                                                    "type": type,
                                                                                    "imageUrl": imageUrl,
                                                                                    "imagePipeline": controller.disposeStages(stages)
                                                                                },
                                                                            ],
                                                                        }

                                                                    if (form.isValid()) {
                                                                        JSAjaxRequest(url, 'POST', true, result, '上传成功', function (require, success, response) {
                                                                            if (success) {
                                                                                var responseText = Ext.JSON.decode(response.responseText);
                                                                                if (responseText.success) {
                                                                                    var data = responseText.data;
                                                                                    window.open(data['fileUrl']);
                                                                                    win.close();
                                                                                }
                                                                            }
                                                                        }, true);
                                                                    }
                                                                }
                                                            }
                                                        },
                                                    }).show();
                                                }
                                            },
                                        ],
                                    },
                                    {
                                        xtype: 'fieldcontainer',
                                        itemId: 'cut',
                                        name: 'cut',
                                        hidden: true,
                                        disabled: true,
                                        width: '100%',
                                        height: 210,
                                        layout: 'hbox',
                                        diyGetValue: function () {
                                            var me = this,
                                                isVisible = me.isVisible(),
                                                items = me.items.items,
                                                result = {};
                                            items.forEach(item => {
                                                const {itemId, name} = item,
                                                    value = item.diyGetValue ? item.diyGetValue() : item.getValue();

                                                Ext.Object.merge(result, value);
                                            });
                                            return isVisible ? result : null;
                                        },
                                        diySetValue: function (data) {
                                            const me = this,
                                                items = me.items.items;

                                            if (data) {
                                                items.forEach(item => {
                                                    const {itemId, name} = item;
                                                    if (name) {
                                                        item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                                                    } else {
                                                        item.diySetValue ? item.diySetValue(data) : item.setValue(data);
                                                    }
                                                })
                                            }
                                        },
                                        items: [
                                            {
                                                xtype: 'fieldcontainer',
                                                itemId: 'cut',
                                                width: 400,
                                                margin: '10 5 5 25',
                                                diyGetValue: function () {
                                                    var me = this,
                                                        isVisible = me.isVisible(),
                                                        items = me.items.items,
                                                        result = {};
                                                    items.forEach(item => {
                                                        const {itemId, name} = item,
                                                            value = item.diyGetValue ? item.diyGetValue() : item.getValue();

                                                        if (itemId === 'cutStart' || itemId === 'cutSize') {
                                                            Ext.Object.merge(result, value);
                                                        } else {
                                                            result[itemId] = value;
                                                        }
                                                    });
                                                    return isVisible ? result : null;
                                                },
                                                diySetValue: function (data) {
                                                    const me = this,
                                                        items = me.items.items;

                                                    if (data) {
                                                        items.forEach(item => {
                                                            const {itemId, name} = item;
                                                            if (name) {
                                                                item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                                                            } else {
                                                                item.diySetValue ? item.diySetValue(data) : item.setValue(data);
                                                            }
                                                        })
                                                    }
                                                },
                                                items: [
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('clazz'),
                                                        hidden: true,
                                                        name: 'clazz',
                                                        itemId: 'clazz',
                                                        diyGetValue: function () {
                                                            return 'com.qpp.cgp.domain.image.pipeline.process.Crop';
                                                        }
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        fieldLabel: i18n.getKey('type'),
                                                        hidden: true,
                                                        name: 'type',
                                                        itemId: 'type',
                                                        diyGetValue: function () {
                                                            return 'clip';
                                                        }
                                                    },
                                                    {
                                                        xtype: 'numberfield',
                                                        fieldLabel: i18n.getKey('sortOrder'),
                                                        hidden: true,
                                                        name: 'sortOrder',
                                                        itemId: 'sortOrder',
                                                        diyGetValue: function () {
                                                            return 1;
                                                        }
                                                    },
                                                    {
                                                        xtype: 'fieldcontainer',
                                                        itemId: 'cutStart',
                                                        width: '90%',
                                                        layout: 'vbox',
                                                        margin: '20 10 5 10',
                                                        fieldLabel: i18n.getKey('剪裁起点'),
                                                        defaults: {
                                                            xtype: 'create_valueexfield',
                                                            margin: '0 10 0 10',
                                                            width: 500,
                                                            labelWidth: 50,
                                                            allowBlank: false,
                                                            contextStore: contextStore,
                                                        },
                                                        diyGetValue: function () {
                                                            var me = this,
                                                                items = me.items.items,
                                                                result = {};
                                                            items.forEach(item => {
                                                                const {itemId, name} = item,
                                                                    value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                                                Ext.Object.merge(result, value);
                                                            });
                                                            return result;
                                                        },
                                                        diySetValue: function (data) {
                                                            const me = this,
                                                                items = me.items.items;

                                                            if (data) {
                                                                items.forEach(item => {
                                                                    const {itemId, name} = item;
                                                                    if (name) {
                                                                        item.diySetValue ? item.diySetValue(data) : item.setValue(data);
                                                                    }
                                                                })
                                                            }
                                                        },
                                                        items: [
                                                            {
                                                                fieldLabel: i18n.getKey('X'),
                                                                name: 'x',
                                                                itemId: 'x',
                                                            },
                                                            {
                                                                fieldLabel: i18n.getKey('Y'),
                                                                name: 'y',
                                                                itemId: 'y',
                                                            },
                                                        ]
                                                    },
                                                    {
                                                        xtype: 'fieldcontainer',
                                                        itemId: 'cutSize',
                                                        layout: 'vbox',
                                                        width: '90%',
                                                        margin: '20 10 5 10',
                                                        fieldLabel: i18n.getKey('剪裁尺寸'),
                                                        defaults: {
                                                            xtype: 'create_valueexfield',
                                                            margin: '0 10 0 10',
                                                            width: 500,
                                                            labelWidth: 50,
                                                            allowBlank: false,
                                                            contextStore: contextStore
                                                        },
                                                        diySetValue: function (data) {
                                                            const me = this,
                                                                items = me.items.items;

                                                            if (data) {
                                                                items.forEach(item => {
                                                                    const {itemId, name} = item;
                                                                    if (name) {
                                                                        item.diySetValue ? item.diySetValue(data) : item.setValue(data);
                                                                    }
                                                                })
                                                            }
                                                        },
                                                        diyGetValue: function () {
                                                            var me = this,
                                                                items = me.items.items,
                                                                result = {};
                                                            items.forEach(item => {
                                                                const {itemId, name} = item,
                                                                    value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                                                Ext.Object.merge(result, value);
                                                            });
                                                            return result;
                                                        },
                                                        items: [
                                                            {
                                                                fieldLabel: i18n.getKey('W'),
                                                                name: 'width',
                                                                itemId: 'width',
                                                            },
                                                            {
                                                                fieldLabel: i18n.getKey('L'),
                                                                name: 'height',
                                                                itemId: 'height',
                                                            }
                                                        ]
                                                    },
                                                ]
                                            },
                                            {
                                                xtype: 'numberfield',
                                                fieldLabel: i18n.getKey('剪切时DPI基数'),
                                                name: 'dpi',
                                                itemId: 'dpi',
                                                margin: '35 5 5 25',
                                                labelWidth: 100,
                                                diyGetValue: function () {
                                                    var me = this;
                                                    return {
                                                        [me['name']]: me.getValue()
                                                    }
                                                }
                                            },
                                        ]
                                    },
                                    {
                                        xtype: 'combo',
                                        fieldLabel: i18n.getKey('旋转角度'),
                                        name: 'rotate',
                                        itemId: 'rotate',
                                        margin: '20 10 5 10',
                                        hidden: true,
                                        disabled: true,
                                        store: {
                                            fields: ['value', 'key'],
                                            data: [
                                                {
                                                    value: 45,
                                                    key: 45
                                                },
                                                {
                                                    value: 90,
                                                    key: 90
                                                },
                                                {
                                                    value: 135,
                                                    key: 135
                                                },
                                                {
                                                    value: 180,
                                                    key: 180
                                                },
                                                {
                                                    value: 225,
                                                    key: 225
                                                },
                                                {
                                                    value: 270,
                                                    key: 270
                                                },
                                            ]
                                        },
                                        diyGetValue: function () {
                                            var me = this,
                                                isVisible = me.isVisible(),
                                                value = me.getValue();
                                            return isVisible ? {
                                                type: "rotate",
                                                clazz: "com.qpp.cgp.domain.image.pipeline.process.Rotate",
                                                sortOrder: 2,
                                                degree: +value
                                            } : null;
                                        },
                                        diySetValue: function (data) {
                                            var me = this,
                                                {degree} = data;
                                            me.setValue(degree);
                                        },
                                        displayField: 'value',
                                        valueField: 'key',
                                    },
                                ]
                            },
                        ]
                    }
                },
                MASK: function () {
                    return {
                        xtype: 'errorstrickform',
                        itemId: 'MASK',
                        defaults: {
                            margin: '10 25 5 25',
                            width: 350,
                        },
                        diyGetValue: function () {
                            var me = this,
                                result = {},
                                items = me.items.items;

                            items.forEach(item => {
                                const {name, itemId, disabled} = item;
                                if (name && !disabled) {
                                    result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                }
                            })

                            return result;
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('id'),
                                hidden: true,
                                allowBlank: true,
                                name: '_id',
                                itemId: '_id',
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('mockupGenerateConfigId'),
                                hidden: true,
                                name: 'mockupGenerateConfigId',
                                itemId: 'mockupGenerateConfigId',
                                allowBlank: true,
                                value: mockupGenerateConfigId
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('clazz'),
                                hidden: true,
                                name: 'clazz',
                                itemId: 'clazz',
                                diySetValue: function () {
                                    const me = this,
                                        typeGather = {
                                            IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                                            MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                                            COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
                                        }
                                    me.setValue(typeGather[pageType])
                                },
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('占位符'),
                                name: 'code',
                                itemId: 'code',
                                // fieldStyle: 'background-color: silver',
                                readOnly: true
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('占位符类型'),
                                name: 'type',
                                itemId: 'type',
                                value: pageType,
                                // fieldStyle: 'background-color: silver',
                                readOnly: true
                            },
                            {
                                xtype: 'key_to_condition_grid',
                                width: 700,
                                name: 'conditionDTO',
                                itemId: 'conditionDTO',
                                fieldLabel: i18n.getKey('执行条件'),
                                allowBlank: true,
                                hidden: true,
                                returnType: 'ExpressionDto',
                                defaultReturnValue: {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": true
                                        }
                                    },
                                    "condition": null
                                },
                                winConfig: {
                                    formConfig: {
                                        selectType: 'NON',
                                        valueType: 'Boolean',
                                        outputValueFieldConfig: {
                                            initBaseConfig: {
                                                clazzReadOnly: false,
                                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                                defaultValueType: 'Boolean',
                                                valueTypeReadOnly: true,
                                            },
                                        },//输出值的组件配置
                                    }
                                },
                                contextStore: contextStore,
                            },
                            {
                                xtype: 'textfield',
                                name: 'condition',
                                itemId: 'condition',
                                allowBlank: true,
                                hidden: true,
                                diyGetValue: function () {
                                    var me = this,
                                        formCfg = me.ownerCt,
                                        condition = formCfg.getComponent('conditionDTO'),
                                        data = condition.diyGetValue();

                                    if (data) {
                                        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                            contextStore: contextStore
                                        });

                                        var controller = conditionController.builderController(data);

                                        data = controller.generate();
                                    }

                                    return data;
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    me.originalData = data;
                                },
                                fieldLabel: i18n.getKey('conditionDTO'),
                            },
                            {
                                xtype: 'radiogroup',
                                width: 400,
                                itemId: 'conditionType',
                                fieldLabel: i18n.getKey('条件类型'),
                                allowBlank: false,
                                items: [
                                    {
                                        boxLabel: '默认值',
                                        name: 'isDefaults',
                                        inputValue: true,
                                        checked: true
                                    },
                                    {
                                        boxLabel: '自定义条件',
                                        name: 'isDefaults',
                                        inputValue: false,
                                    },
                                ],
                                listeners: {
                                    change: function (comp, newValue) {
                                        var form = comp.ownerCt,
                                            {isDefaults} = newValue,
                                            valueGather = [
                                                {
                                                    compName: 'isVisible',
                                                    visible: isDefaults,
                                                    disabled: !isDefaults
                                                },
                                                {
                                                    compName: 'visibleDTO',
                                                    visible: !isDefaults,
                                                    disabled: isDefaults
                                                },
                                            ];

                                        valueGather.forEach(item => {
                                            var {compName, visible, disabled} = item,
                                                comp = form.getComponent(compName);

                                            comp.setVisible(visible);
                                            comp.setDisabled(disabled);
                                        })
                                    }
                                }
                            },
                            {
                                xtype: 'radiogroup',
                                width: 400,
                                itemId: 'isVisible',
                                fieldLabel: i18n.getKey('占位符操作'),
                                allowBlank: false,
                                items: [
                                    {
                                        boxLabel: '显示',
                                        itemId: 'show',
                                        name: 'isVisible',
                                        inputValue: true,
                                        checked: true
                                    },
                                    {
                                        boxLabel: '隐藏',
                                        itemId: 'hide',
                                        name: 'isVisible',
                                        inputValue: false,
                                    },
                                    /* {
                                         xtype: 'atag_displayfield',
                                         itemId: 'test',
                                         width: 120,
                                         margin: '0 0 0 20',
                                         value: JSCreateHyperLink('执行条件'),
                                         tooltip: '测试',
                                         isVisible: false,
                                         clickHandler: function () {
                                             var me = this,
                                                 form = me.ownerCt.ownerCt,
                                                 visibleDTO = form.getComponent('visibleDTO'),
                                                 visible = form.getComponent('visible'),
                                                 compGather = [
                                                     {
                                                         comp: visibleDTO,
                                                         visible: !me.isVisible,
                                                         disabled: me.isVisible
                                                     },
                                                     {
                                                         comp: visible,
                                                         visible: false,
                                                         disabled: false
                                                     },
                                                 ]
         
                                             compGather.forEach(item => {
                                                 const {comp, visible, disabled} = item;
                                                 comp.setVisible(visible);
                                                 comp.setDisabled(disabled);
                                             })
         
                                             me.isVisible = !me.isVisible;
                                         }
                                     },*/
                                ],
                            },
                            {
                                xtype: 'key_to_condition_grid',
                                width: 700,
                                name: 'visibleDTO',
                                itemId: 'visibleDTO',
                                returnType: 'ValueExDto',
                                fieldLabel: i18n.getKey('占位符操作'),
                                hidden: true,
                                disabled: true,
                                allowBlank: false,
                                defaultReturnValue: {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": false
                                        }
                                    },
                                    "condition": null
                                },
                                winConfig: {
                                    formConfig: {
                                        selectType: 'NON',
                                        valueType: 'Boolean',
                                        outputValueFieldConfig: {
                                            initBaseConfig: {
                                                clazzReadOnly: false,
                                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                                defaultValueType: 'Boolean',
                                                valueTypeReadOnly: true,
                                            },
                                        },//输出值的组件配置
                                    }
                                },
                                contextStore: contextStore,
                                setCompStyle: function () {
                                    var me = this,
                                        form = me.ownerCt,
                                        conditionType = form.getComponent('conditionType'),
                                        isVisible = form.getComponent('isVisible');

                                    me.setDisabled(false);
                                    me.setVisible(true);
                                    isVisible.setDisabled(true);
                                    isVisible.setVisible(false);
                                    conditionType.setValue({
                                        isDefaults: false
                                    })
                                },
                                diySetValue: function (data) {
                                    var me = this;

                                    try {
                                        if (data && data.function) {
                                            var baseBom = data.function.paragraph['P1'];
                                            me.setBaseBom(baseBom);
                                            me.setCompStyle();
                                        }
                                    } catch (e) {
                                        console.log(e)
                                    }
                                },
                            },
                            {
                                xtype: 'textfield',
                                name: 'visible',
                                itemId: 'visible',
                                hidden: true,
                                getDefaultValue: function (boolean) {
                                    return {
                                        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                                        "type": "Boolean",
                                        "constraints": [],
                                        "expression": {
                                            "clazz": "com.qpp.cgp.expression.Expression",
                                            "resultType": "Boolean",
                                            "expressionEngine": "JavaScript",
                                            "inputs": [],
                                            "expression": `function expression(args) {  if(true){return (${boolean});}};`
                                        }
                                    }
                                },
                                diyGetValue: function () {
                                    var me = this,
                                        formCfg = me.ownerCt,
                                        isVisibleComp = formCfg.getComponent('isVisible'),
                                        condition = formCfg.getComponent('visibleDTO'),
                                        isVisibleCompValue = isVisibleComp.getValue(),
                                        isVisible = condition.isVisible(),
                                        data = condition.diyGetValue();

                                    if (isVisible) {
                                        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                            contextStore: contextStore
                                        });

                                        var controller = conditionController.builderController(data);

                                        data = controller.generate();
                                    } else {
                                        data = me.getDefaultValue(isVisibleCompValue['isVisible']);
                                    }

                                    return data;
                                },
                                diySetValue: function (data) {
                                    var me = this,
                                        form = me.ownerCt,
                                        visibleDTO = form.getComponent('visibleDTO'),
                                        isVisible = form.getComponent('isVisible'),
                                        expression = data?.expression?.expression;

                                    me.originalData = data;

                                    try {
                                        var cleanedStr = expression?.match(/return\s+([^;]+);/g),
                                            result = cleanedStr[0].replace(/return\s+([^;]+);/, '$1').trim();

                                        if (['(false)', 'false'].includes(result)) {
                                            isVisible.setValue({
                                                isVisible: false
                                            })
                                        } else if (['(true)', 'true'].includes(result)) {
                                            isVisible.setValue({
                                                isVisible: true
                                            })
                                        } else {
                                            data && visibleDTO.setVisible(true);
                                        }
                                    } catch (e) {
                                        data && visibleDTO.setVisible(true);
                                    }
                                },
                                fieldLabel: i18n.getKey('visibleDTO'),
                            },
                        ]
                    }
                },
                COLOR: function () {
                    return {
                        xtype: 'errorstrickform',
                        itemId: 'COLOR',
                        defaults: {
                            margin: '10 25 5 25',
                            width: 350,
                        },
                        diyGetValue: function () {
                            var me = this,
                                result = {},
                                items = me.items.items;

                            items.forEach(item => {
                                const {name, itemId} = item;
                                if (name) {
                                    result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                                }
                            })

                            return result;
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('id'),
                                hidden: true,
                                allowBlank: true,
                                name: '_id',
                                itemId: '_id',
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('mockupGenerateConfigId'),
                                hidden: true,
                                name: 'mockupGenerateConfigId',
                                itemId: 'mockupGenerateConfigId',
                                allowBlank: true,
                                value: mockupGenerateConfigId
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('clazz'),
                                hidden: true,
                                name: 'clazz',
                                itemId: 'clazz',
                                diySetValue: function () {
                                    const me = this,
                                        typeGather = {
                                            IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                                            MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                                            COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
                                        }
                                    me.setValue(typeGather[pageType])
                                },
                            },
                            {
                                xtype: 'key_to_condition_grid',
                                width: 700,
                                name: 'conditionDTO',
                                itemId: 'conditionDTO',
                                fieldLabel: i18n.getKey('执行条件'),
                                allowBlank: true,
                                hidden: true,
                                returnType: 'ExpressionDto',
                                defaultReturnValue: {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": true
                                        }
                                    },
                                    "condition": null
                                },
                                winConfig: {
                                    formConfig: {
                                        selectType: 'NON',
                                        valueType: 'Boolean',
                                        outputValueFieldConfig: {
                                            initBaseConfig: {
                                                clazzReadOnly: false,
                                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                                defaultValueType: 'Boolean',
                                                valueTypeReadOnly: true,
                                            },
                                        },//输出值的组件配置
                                    }
                                },
                                contextStore: contextStore,
                            },
                            {
                                xtype: 'textfield',
                                name: 'condition',
                                itemId: 'condition',
                                allowBlank: true,
                                hidden: true,
                                diyGetValue: function () {
                                    var me = this,
                                        formCfg = me.ownerCt,
                                        condition = formCfg.getComponent('conditionDTO'),
                                        data = condition.diyGetValue();

                                    if (data) {
                                        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                            contextStore: contextStore
                                        });

                                        var controller = conditionController.builderController(data);

                                        data = controller.generate();
                                    }

                                    return data;
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    me.originalData = data;
                                },
                                fieldLabel: i18n.getKey('conditionDTO'),
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('占位符'),
                                name: 'code',
                                itemId: 'code',
                                // fieldStyle: 'background-color: silver',
                                readOnly: true
                            },
                            {
                                xtype: 'displayfield',
                                fieldLabel: i18n.getKey('占位符类型'),
                                name: 'type',
                                itemId: 'type',
                                value: pageType,
                                // fieldStyle: 'background-color: silver',
                                readOnly: true
                            },
                            {
                                xtype: 'key_to_condition_grid',
                                width: 700,
                                name: 'colorDTO',
                                itemId: 'colorDTO',
                                fieldLabel: i18n.getKey('颜色填充配置'),
                                returnType: 'ValueExDto',
                                allowBlank: false,
                                defaultReturnValue: {
                                    "clazz": "IfCondition",
                                    "statement": {
                                        "clazz": "ReturnStructure",
                                        "value": {
                                            "clazz": "ConstantValue",
                                            "valueType": "Boolean",
                                            "value": false
                                        }
                                    },
                                    "condition": null
                                },
                                winConfig: {
                                    formConfig: {
                                        selectType: 'NON',
                                        valueType: 'String',
                                        outputValueFieldConfig: {
                                            initBaseConfig: {
                                                clazzReadOnly: false,
                                                defaultClass: 'ConstantValue',//ConstantValue,ProductAttributeValue,ContextPathValue,CalculationValue，
                                                defaultValueType: 'String',
                                                valueTypeReadOnly: true,
                                            },
                                        },//输出值的组件配置
                                    }
                                },
                                contextStore: contextStore,
                            },
                            {
                                xtype: 'textfield',
                                name: 'color',
                                itemId: 'color',
                                hidden: true,
                                diyGetValue: function () {
                                    var me = this,
                                        formCfg = me.ownerCt,
                                        condition = formCfg.getComponent('colorDTO'),
                                        data = condition.diyGetValue();

                                    if (data) {
                                        var conditionController = Ext.create('CGP.common.conditionv2.controller.MainController', {
                                            contextStore: contextStore
                                        });

                                        var controller = conditionController.builderController(data);

                                        data = controller.generate();
                                    }

                                    return data;
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    me.originalData = data;
                                },
                                fieldLabel: i18n.getKey('colorDTO'),
                            },
                        ]
                    }
                },
            };

        me.add(formGather[pageType]());
    },
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

        me.items = [];
        me.bbar = {
            xtype: 'bottomtoolbar',
            hidden: me.readOnly,
            saveBtnCfg: {
                text: i18n.getKey('submit'),
                getOriginalCodeIndex: function () {
                    var {store, girdItemCode} = me,
                        result = 0,
                        data = store.proxy.data;

                    data.forEach((item, index) => {
                        if (item['code'] === girdItemCode) {
                            result = index;
                        }
                    })

                    return result;
                },
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        {pageType, store, index, originalId, imageWidth, imageHeight} = me,
                        form = me.getComponent(pageType),
                        formValue = Ext.Object.merge(me.getValue(), {
                            imageWidth,
                            imageHeight,
                        }),
                        originalCodeIndex = btn.getOriginalCodeIndex();

                    if (form.isValid()) {
                        // 如果是编辑状态下 单独更新图层配置
                        if (formValue['_id'] && originalId) {
                            const url = adminPath + 'api/mockupLayerFillConfigs/' + formValue['_id'];
                            controller.asyncEditQuery(url, formValue, true, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    console.log(responseText);
                                }
                            })
                        }

                        console.log(formValue)
                        store.proxy.data.splice(originalCodeIndex, 1, formValue);
                        store.load();
                        me.close();
                    }
                }
            }
        }
        me.callParent(arguments);
        me.on('afterrender', function () {
            me.setFormComponent()
            if (me.data) {
                me.setValue(me.data);
            }
        })
    },
    getValue: function () {
        var me = this,
            {pageType} = me,
            form = me.getComponent(pageType);

        return form.diyGetValue();
    },
    setValue: function (data) {
        var me = this,
            {pageType} = me,
            form = me.getComponent(pageType),
            items = form.items.items;

        if (data) {
            items.forEach(item => {
                const {itemId, name} = item;
                if (name) {
                    item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                }
            })
        }
    },
})
