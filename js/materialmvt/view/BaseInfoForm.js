/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.common.store.MaterialViewTypeStore',
    'CGP.common.valueExV3.ValueExField',
    'CGP.common.condition.ConditionFieldV3',
    'CGP.product.view.productconfig.productdesignconfig.store.MaterialViewType'
]);
Ext.define('CGP.materialmvt.view.BaseInfoForm', {
    extend: 'Ext.panel.Panel',
    layout: 'fit',
    recordId: null,
    isValid: function () {
        var me = this;
        var form = this.getComponent('form');
        var isValid = form.isValid();
        if (isValid == false) {
            me.ownerCt.setActiveTab(me);
        }
        return isValid;
    },
    getValue: function () {
        var me = this;
        var form = me.down('form');
        var data = {};
        data = form.getValue();
        if (data.actualParams) {
            data = Ext.Object.merge(data, data.actualParams);
        } else {
            data = Ext.Object.merge(data, {
                actualHeightEx: null,
                actualWidthEx: null,
                actualUnit: null
            });
        }
        //对conditionDTO字段进行处理，用改字段生成condition字段,如果以前有旧数据,使用以前的
        //如果是使用conditionDTO组件，再期其清空数据时，把condition也做清除
        var conditionDTO = form.getComponent('conditionDTO');
        if (data.conditionDTO) {
            data.condition = conditionDTO.getExpression();
        } else {
            data.condition = null;
        }
        return data;
    },
    setValue: function (data) {
        var me = this;
        var form = me.down('form');
        if (data.actualHeightEx || data.actualWidthEx || data.actualUnit) {
            data.actualParams = {
                actualHeightEx: data.actualHeightEx,
                actualWidthEx: data.actualWidthEx,
                actualUnit: data.actualUnit
            };
        }
        //编辑时，code不能修改
        form.setValue(data);
        form.getComponent('code').setReadOnly(true);
        form.getComponent('code').setFieldStyle('background-color: silver');
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('baseInfo');
        me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.controller.Controller');
        //这里是树形结构展示时，直接设置其路径
        var contentAttributeStore = me.contentAttributeStore;
        var materialViewTypeStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.store.MaterialViewType', {});
        var form = {
            xtype: 'errorstrickform',
            isValidForItems: true,
            useForEach: true,
            border: false,
            itemId: 'form',
            header: false,
            defaults: {
                width: 500,
                margin: '5 15 0 15'
            },
            items: [
                {
                    xtype: 'hiddenfield',
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.bom.MaterialMvt',
                    name: 'clazz',
                },
                {
                    xtype: 'hiddenfield',
                    itemId: '_id',
                    name: '_id',
                },
                {
                    xtype: 'hiddenfield',
                    itemId: 'material',
                    name: 'material',
                    value: JSGetQueryString('materialId'),
                    diyGetValue: function () {
                        return {
                            _id: this.getValue(),
                            clazz: JSGetQueryString('materialClazz'),
                        };
                    },
                    diySetValue: function (data) {
                        this.setValue(data._id);
                    }
                },
                {
                    xtype: 'textfield',
                    itemId: 'name',
                    name: 'name',
                    fieldLabel: i18n.getKey('name'),
                    allowBlank: false
                },
                {
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('displayName'),
                    name: 'displayName',
                    itemId: 'displayName',
                    allowBlank: true,
                    tipInfo: '预览时作为展示信息'
                },
                {
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('code'),
                    name: 'code',
                    itemId: 'code',
                    allowBlank: false,
                    vtype: 'code',
                },
                {
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('sortOrder'),
                    name: 'sortOrder',
                    itemId: 'sortOrder',
                    allowBlank: false
                },
                {
                    xtype: 'gridcombo',
                    id: 'materialViewType',
                    fieldLabel: i18n.getKey('materialViewType'),
                    itemId: 'materialViewType',
                    name: "materialViewType",
                    allowBlank: false,
                    displayField: 'name',
                    valueField: '_id',
                    editable: false,
                    store: materialViewTypeStore,
                    matchFieldWidth: false,
                    multiSelect: false,
                    autoScroll: true,
                    filterCfg: {
                        layout: {
                            type: 'column',
                            columns: 2
                        },
                        items: [{
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('id'),
                            name: '_id',
                            isLike: false,
                            itemId: 'id',
                            width: 200,
                            labelWidth: 40
                        }, {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('name'),
                            name: 'name',
                            itemId: 'name',
                            width: 200,
                            labelWidth: 40
                        }]
                    },
                    gridCfg: {
                        store: materialViewTypeStore,
                        height: 350,
                        width: 550,
                        autoScroll: true,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                dataIndex: '_id',
                            },
                            {
                                text: i18n.getKey('name'),
                                width: 180,
                                dataIndex: 'name',
                            },
                            {
                                text: i18n.getKey('description'),
                                width: 220,
                                dataIndex: 'description',
                            }
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: materialViewTypeStore,
                        }
                    },
                    listeners: {
                        change: function (gridCombo, newValue, oldValue) {
                            var mvtData = gridCombo.getArrayValue();
                            if (Ext.Object.isEmpty(mvtData)) {
                                return;
                            }
                            var tabPanel = gridCombo.ownerCt.ownerCt.ownerCt;
                            var variableDataSourceQtyCfg = tabPanel.getComponent('variableDataSourceQtyCfg');
                            var placeHolderVdCfg = tabPanel.getComponent('PlaceHolderVdCfg');
                            var pageContentSchemaId = mvtData.pageContentSchema._id;
                            var url = adminPath + 'api/pageContentSchemas/' + pageContentSchemaId;
                            JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    var responseData = responseText.data;
                                    if (responseText.success) {
                                        var data = responseData;
                                        tabPanel.remove(placeHolderVdCfg);
                                        tabPanel.remove(variableDataSourceQtyCfg);
                                        if (data.pageContentItemPlaceholders && data.pageContentItemPlaceholders.length > 0) {
                                            placeHolderVdCfg = Ext.create("CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.PlaceHolderVdCfg", {
                                                pageContentSchemaId: pageContentSchemaId,
                                                placeHolderVdCfgs: tabPanel.data ? (tabPanel.data.placeHolderVdCfgs || []) : []
                                            });
                                            variableDataSourceQtyCfg = Ext.create("CGP.product.view.productconfig.productdesignconfig.view.productmaterialviewtype.view.VariableDataSourceQtyCfg", {
                                                pageContentSchemaId: pageContentSchemaId,
                                                variableDataSourceQtyCfgs: tabPanel.data ? (tabPanel.data.variableDataSourceQtyCfgs || []) : []
                                            });
                                            tabPanel.add(placeHolderVdCfg);
                                            tabPanel.add(variableDataSourceQtyCfg);
                                        }
                                    }
                                }
                            });
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        var data = me.getArrayValue();
                        return {
                            _id: data._id,
                            idReference: 'MaterialViewType',
                            clazz: 'com.qpp.cgp.domain.bom.MaterialViewType'
                        };
                    },
                    diySetValue: function (data) {
                        var me = this;
                        me.setInitialValue([data._id]);
                    },
                    gotoConfigHandler: function () {
                        var me = this;
                        var _id = me.getSingleValue();
                        JSOpen({
                            id: 'materialviewtypepage',
                            url: path + 'partials/materialviewtype/main.html?_id=' + _id,
                            title: '物料ViewType',
                            refresh: true
                        });
                    }
                },
                {
                    xtype: 'valueexfield',
                    name: 'condition',
                    itemId: 'condition',
                    allowBlank: true,
                    hidden: true,
                    fieldLabel: i18n.getKey('condition'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        expressionConfig: {//配置最里层的表达式编写组件配置
                            contentAttributeStore: contentAttributeStore,
                        },
                        defaultValueConfig: {
                            type: 'Boolean',
                            clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                            typeSetReadOnly: true,
                            clazzSetReadOnly: false
                        }
                    },
                },
                {
                    xtype: 'conditionfieldv3',
                    fieldLabel: i18n.getKey('condition'),
                    itemId: 'conditionDTO',
                    checkOnly: false,
                    inputModel: 'MULTI',
                    contentAttributeStore: contentAttributeStore,
                    name: 'conditionDTO',
                    allowBlank: true,
                },
                {//需要用的实际参数
                    xtype: 'uxfieldset',
                    title: i18n.getKey('actualParams'),
                    name: 'actualParams',
                    itemId: 'actualParams',
                    legendItemConfig: {
                        disabledBtn: {
                            hidden: false,
                            disabled: false,
                            isUsable: false,//初始化时，是否是禁用
                        }
                    },
                    defaults: {
                        allowBlank: false,
                    },
                    items: [
                        {
                            name: 'actualWidthEx',
                            xtype: 'valueexfield',
                            width: '100%',
                            commonPartFieldConfig: {
                                expressionConfig: {//配置最里层的表达式编写组件配置
                                    contentAttributeStore: contentAttributeStore,
                                },
                                uxTextareaContextData: true,
                                defaultValueConfig: {
                                    type: 'Number',
                                    typeSetReadOnly: true,
                                }
                            },
                            fieldLabel: i18n.getKey('actualWidth'),
                            itemId: 'actualWidthEx'
                        },
                        {
                            name: 'actualHeightEx',
                            xtype: 'valueexfield',
                            width: '100%',
                            commonPartFieldConfig: {
                                uxTextareaContextData: true,
                                expressionConfig: {//配置最里层的表达式编写组件配置
                                    contentAttributeStore: contentAttributeStore,
                                },
                                defaultValueConfig: {
                                    type: 'Number',
                                    typeSetReadOnly: true,
                                }
                            },
                            fieldLabel: i18n.getKey('actualHeight'),
                            itemId: 'actualHeightEx'
                        },
                        {
                            xtype: 'combo',
                            name: 'actualUnit',
                            width: '100%',
                            fieldLabel: i18n.getKey('actualUnit'),
                            itemId: 'actualUnit',
                            value: 'mm',
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'display'],
                                data: [

                                    {
                                        value: 'cm',
                                        display: i18n.getKey('cm')
                                    },
                                    {
                                        value: 'mm',
                                        display: i18n.getKey('mm')
                                    },
                                    {
                                        value: 'in',
                                        display: i18n.getKey('in')
                                    }
                                ]
                            }),
                            editable: false,
                            valueField: 'value',
                            displayField: 'display'
                        }
                    ]
                },
                {
                    xtype: 'textfield',
                    name: 'mvtGroup',
                    itemId: 'mvtGroup',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('mvtGroup'),
                    tipInfo: '把多个PMVT或者SMVT分为一组'
                },
                {
                    xtype: 'booleancombo',
                    name: 'isPreview',
                    itemId: 'isPreview',
                    allowBlank: true,
                    fieldLabel: i18n.getKey('是否作为预览'),
                    tipInfo: '是否作为预览'
                },
                // STICKER,
                // BACKGROUND,
                // FOREGROUND;
                {
                    xtype: 'multicombobox',
                    name: 'supportedResourceTypes',
                    itemId: 'supportedResourceTypes',
                    allowBlank: true,
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    fieldLabel: i18n.getKey('支持的资源库业务类型'),
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                value: 'STICKER',
                                display: 'STICKER'
                            },
                            {
                                value: 'BACKGROUND',
                                display: 'BACKGROUND'
                            },
                            {
                                value: 'FOREGROUND',
                                display: 'FOREGROUND'
                            }
                        ]
                    }
                },
                {
                    xtype: 'combo',
                    name: 'designMethod',
                    itemId: 'designMethod',
                    fieldLabel: i18n.getKey('设计方式'),
                    value: 'FIX',
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [

                            {
                                value: 'FIX',
                                display: '固定设计'
                            },
                            {
                                value: 'RANDOM',
                                display: '随机卡设计'
                            }
                        ]
                    },
                }
            ]
        };
        me.items = [form];
        me.callParent(arguments);
    }
});
