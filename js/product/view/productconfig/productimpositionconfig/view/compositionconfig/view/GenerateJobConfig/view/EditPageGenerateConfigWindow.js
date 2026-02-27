/**
 * Created by nan on 2020/7/3.
 * 现在根据选择pageConfig中的pagePCGenerateConfig的配置完成情况
 * pagePCGenerateConfig是用于生成pc的
 * 进行区别处理没pc生成配置时，不用选择pmvt，且手动选择物料路径
 *
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.LocationMVTGridCombo'
])
Ext.define('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.GenerateJobConfig.view.EditPageGenerateConfigWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    title: i18n.getKey('编辑page生成配置'),
    productMaterialViewTypeStore: null,
    pageConfigId: null,
    record: null,
    pageConfig: null,
    rtTypeId: null,
    gridFieldGrid: null,
    bomConfigId: null,
    rowIndex: null,
    designId: null,
    isNeedPMVT: false,//是否需要pmvt数据，根据pageConfig中pc生成方式判断，数据绘制就是需要pmvt配置
    contextTemplate: null,
    contentData: null,
    listeners: {
        afterrender: function (win) {
            if (win.record) {
                var from = win.items.items[0];
                var data = win.record.getData();
                from.setValue(data);
            }
        }
    },
    isValid: function () {
        var isValid = true,
            errors = {};
        this.items.items.forEach(function (f) {
            if (!f.isValid()) {
                var errorInfo = f.getErrors();
                if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {//处理uxfieldContainer的错误信息
                    errors = Ext.Object.merge(errors, errorInfo);
                } else {
                    errors[f.getFieldLabel()] = errorInfo;
                }
                isValid = false;

            }
        });
        return isValid;
    },
    initComponent: function () {
        var me = this;
        var rtTypeId = me.rtTypeId = (me.pageConfig.context ? me.pageConfig.context._id : null);
        var designId = me.designId;
        if (me.pageConfig.pagePCGenerateConfig) {
            me.isNeedPMVT = true;
        }
        //获取三种mvt,全部数据
        var allMVTData = [];
        var url = adminPath + `api/materialMvts/productConfigDesign/${designId}/getAllMvt`;
        JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    allMVTData = responseText.data;
                }
            }
        });
        me.items = [
            {
                xtype: 'form',
                defaults: {
                    padding: '10 30 5 30',
                    allowBlank: false,
                    width: 400,
                },
                setValue: function (data) {
                    var me = this;
                    Ext.Object.merge(data, data.designDataConfig);
                    data.mvtInfo = {
                        productMaterialViewTypeId: data.designDataConfig ? data.designDataConfig.productMaterialViewTypeId : null,
                        materialViewTypeCode: data.designDataConfig ? data.designDataConfig.materialViewTypeCode : null
                    };
                    data.clazz = 'com.qpp.cgp.composing.config.PageGenerateConfig';
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        if (data[item.getName()]) {
                            if (item.diySetValue) {
                                item.diySetValue(data[item.getName()]);
                            } else {
                                item.setValue(data[item.getName()]);
                            }
                        }
                    }
                },
                isValid: function () {
                    var me = this;
                    var isValid = true;
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        if (item.isValid() == false) {
                            isValid = false;
                        }
                    }
                    return isValid;
                },
                items: [
                    {
                        name: 'isExtra',
                        itemId: 'isExtra',
                        xtype: 'booleancombo',
                        hidden: true,
                        fieldLabel: i18n.getKey('isExtra'),
                    },
                    {
                        name: 'pageConfigId',
                        xtype: 'textfield',
                        itemId: 'pageConfigId',
                        fieldLabel: i18n.getKey('pageConfigId'),
                        readOnly: true,
                        value: me.pageConfigId,
                        fieldStyle: 'background-color: silver',//设置文本框的样式
                    },
                    {
                        xtype: 'location_mvt_gridcombo',
                        name: 'mvtInfo',
                        itemId: 'mvtInfo',
                        fieldLabel: i18n.getKey('PMVT/MMVT'),
                        displayField: 'code',
                        valueField: '_id',
                        editable: false,
                        hidden: !me.isNeedPMVT,
                        disabled: !me.isNeedPMVT,
                        allMVTData: allMVTData,
                        matchFieldWidth: false,
                        productConfigDesignId: designId,
                        tipInfo: '根据pageConfig中pc生成方式判断，数据绘制就是需要pmvt/mmvt配置',
                        enableClazz: [
                            'com.qpp.cgp.domain.bom.ProductMaterialViewType',
                            'com.qpp.cgp.domain.bom.MaterialMvt'
                        ],
                        listeners: {
                            change: function (gridCombo, newValue, oldValue) {
                                var value = gridCombo.getArrayValue();
                                if (Ext.Object.isEmpty(value)) {
                                    return
                                } else {

                                    var _id = gridCombo.ownerCt.getComponent('_id');
                                    var materialPath = gridCombo.ownerCt.getComponent('materialPath');
                                    var materialViewTypeCode = gridCombo.ownerCt.getComponent('materialViewTypeCode');
                                    var productMaterialViewTypeId = gridCombo.ownerCt.getComponent('productMaterialViewTypeId');
                                    var productMaterialViewTypeCode = gridCombo.ownerCt.getComponent('productMaterialViewTypeCode');
                                    if (value.clazz == 'com.qpp.cgp.domain.bom.MaterialMvt') {
                                        //设置MMVTcode
                                        materialPath.setValue(value.materialPath);
                                        materialViewTypeCode.setValue(value.code);
                                        productMaterialViewTypeCode.setValue(null);
                                        productMaterialViewTypeId.setValue(null);
                                    } else if (value.clazz == 'com.qpp.cgp.domain.bom.ProductMaterialViewType') {
                                        //有code没path字段
                                        if (value && value.materialPath && Ext.isEmpty(value.code)) {
                                            materialPath.setValue(value.materialPath);
                                        } else {
                                            materialPath.setValue('');
                                        }
                                        materialViewTypeCode.setValue(null);
                                        productMaterialViewTypeCode.setValue(value.code);
                                        productMaterialViewTypeId.setValue(value.productMaterialViewTypeId);
                                    }
                                    _id.setValue(value.productConfigDesignId);
                                }
                            }
                        },
                        diyGetValue: function () {
                            return this.getSubmitValue()[0];
                        }
                    },
                    {
                        xtype: 'hiddenfield',
                        allowBlank: true,
                        name: 'productMaterialViewTypeId',
                        itemId: 'productMaterialViewTypeId',
                        fieldLabel: i18n.getKey('productMaterialViewTypeId'),
                    },
                    {
                        xtype: 'hiddenfield',
                        allowBlank: true,
                        name: 'productMaterialViewTypeCode',
                        itemId: 'productMaterialViewTypeCode',
                        fieldLabel: i18n.getKey('productMaterialViewTypeCode'),
                    },
                    //MMVTCode
                    {
                        xtype: 'hiddenfield',
                        allowBlank: true,
                        name: 'materialViewTypeCode',
                        itemId: 'materialViewTypeCode',
                        fieldLabel: i18n.getKey('materialViewTypeCode'),
                    },
                    {
                        xtype: 'fieldcontainer',
                        name: 'materialPath',
                        layout: 'hbox',
                        hidden: me.isNeedPMVT,
                        allowBlank: true,
                        itemId: 'materialPath',
                        fieldLabel: i18n.getKey('materialPath'),
                        items: [
                            {
                                xtype: 'textarea',
                                itemId: 'materialPath',
                                id: 'materialPath',
                                name: 'materialPath',
                                flex: 1,
                                margin: '0 5 0 0',
                                readOnly: true,
                                allowBlank: false,
                                fieldLabel: false
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('choice'),
                                width: 50,
                                itemId: 'button',
                                handler: function () {
                                    var materialPath = Ext.getCmp('materialPath').getValue();
                                    var component = Ext.getCmp('materialPath');
                                    var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
                                    controller.getMaterialPath(me.bomConfigId, materialPath, component);
                                }
                            }
                        ],
                        isValid: function () {
                            return true;
                        },
                        getName: function () {
                            return this.name;
                        },
                        setValue: function (data) {
                            var me = this;
                            me.getComponent('materialPath').setValue(data);
                        },
                        getValue: function () {
                            var me = this;
                            return me.getComponent('materialPath').getValue();
                        }
                    },
                    {
                        name: 'pciQty',
                        xtype: 'numberfield',
                        itemId: 'pciQty',
                        fieldLabel: i18n.getKey('pciQty'),
                        allowBlank: true,
                        hideTrigger: true
                    },
                    {//这个是记录design的id，现在已经没啥用了，但还是保留下来
                        name: '_id',
                        xtype: 'textfield',
                        itemId: '_id',
                        allowBlank: true,
                        hidden: true,
                        readOnly: true,
                    },
                    {
                        xtype: 'conditionfieldv3',
                        name: 'conditionDTO',
                        itemId: 'conditionDTO',
                        allowBlank: true,
                        valueType: 'expression',
                        fieldLabel: i18n.getKey('执行条件'),
                        contentData: me.contentData,
                        contentTemplate: me.contentTemplate
                    },
                    {
                        xtype: 'rttypeattributeinputfieldcontainer',
                        width: 600,
                        name: 'contextConfig',
                        itemId: 'contextConfig',
                        rtTypeId: rtTypeId,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('上下文'),
                        diySetValue: function (data) {
                            var me = this;
                            //使用最新的rtType，不用存在数据库里面的
                            if (data && data.rtType) {
                                data.rtType._id = rtTypeId;
                            }
                            me.setValue(data)
                        }
                    },
                    {
                        name: 'clazz',
                        hidden: true,
                        value: 'com.qpp.cgp.composing.config.PageGenerateConfig',
                        xtype: 'textfield'
                    }
                ],
                bbar: [
                    '->',
                    {
                        xtype: 'button',
                        text: i18n.getKey('confirm'),
                        iconCls: 'icon_agree',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            if (form.isValid()) {
                                var data = {};
                                form.items.items.forEach(function (item) {
                                    if (item.disabled == false) {
                                        //自定义获取值优先级高于普通getValue
                                        if (item.diyGetValue) {
                                            data[item.getName()] = item.diyGetValue();
                                        } else {
                                            data[item.getName()] = item.getValue();
                                        }
                                    }
                                });
                                data.condition = form.getComponent('conditionDTO').getExpression();
                                data.designDataConfig = {
                                    mvtInfo: {
                                        materialViewTypeCode: data.materialViewTypeCode,
                                        productMaterialViewTypeId: data.productMaterialViewTypeId
                                    },
                                    materialPath: data.materialPath,//MMVT的物料路径
                                    materialViewTypeCode: data.materialViewTypeCode,//MMVTCode
                                    productMaterialViewTypeCode: data.productMaterialViewTypeCode,
                                    productMaterialViewTypeId: data.productMaterialViewTypeId,
                                    clazz: 'com.qpp.cgp.composing.config.PageDesignDataConfig',
                                    pciQty: Ext.Number.from(data.pciQty, null),
                                };
                                win.gridFieldGrid.store.proxy.data[win.rowIndex] = data;
                                win.gridFieldGrid.store.load();
                                win.close();
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            win.close();
                        }
                    }
                ]
            }
        ];
        me.callParent();
    },


})
