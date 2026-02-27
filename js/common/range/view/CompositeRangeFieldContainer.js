/**
 * @Description:
 * @author nan
 * @date 2024/10/23
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.CompositeRangeTree',
    'CGP.common.conditionv2.view.ConditionFieldV2',
    'CGP.common.range.model.SingleRangeModel'
])
Ext.define('CGP.common.range.view.CompositeRangeFieldContainer', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.composite_range_fieldcontainer',
    defaults: {
        margin: '5 0',
    },
    layout: 'fit',
    skuAttribute: null,
    contentAttributeStore: null,
    diyGetValue: function () {
        return this.getValue();
    },
    diySetValue: function (data) {
        this.setValue(data);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.common.range.controller.Controller');
        var singleCfg = [{
            xtype: 'simple_range_fieldcontainer',
            name: 'range',
            itemId: 'single',
            flex: 1,
            margin: '5 25',
            allowBlank: false,
            skuAttribute: me.skuAttribute,
            contentAttributeStore: me.contentAttributeStore
        }];
        var compositeCfg = [{
            xtype: 'composite_range_fieldcontainer',
            itemId: 'composite',
            name: 'range',
            skuAttribute: me.skuAttribute,
            contentAttributeStore: me.contentAttributeStore
        }];
        me.items = [
            {
                xtype: 'hiddenfield',
                itemId: 'clazz',
                name: 'clazz',
                value: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO'
            },
            {
                xtype: 'radiogroup',
                fieldLabel: '合并策略',
                columns: 3,
                name: 'mergeStrategy',
                itemId: 'mergeStrategy',
                defaults: {
                    width: 100,
                },
                items: [
                    {boxLabel: '取交集', name: 'value', inputValue: 'INTERSECTION', checked: true,},
                    {boxLabel: '取并集', name: 'value', inputValue: 'UNION'},
                ],
                tipInfo: '合并多个区间范围时选用的策略;例如：范围A为[10,100];范围B为[5,95];如果取交集,则结果为[10,95];如果取并集,则结果为[5,100]',
                diyGetValue: function () {
                    var data = this.getValue();
                    return data.value;
                },
                diySetValue: function (data) {
                    this.setValue({
                        value: data
                    });
                },
            },
            {
                xtype: 'gridfieldwithcrudv2',
                itemId: 'children',
                name: 'children',
                fieldLabel: '区间范围',
                allowBlank: false,
                gridConfig: {
                    store: {
                        xtype: 'store',
                        data: [],
                        fields: ['range'],
                        proxy: {
                            type: 'memory'
                        }
                    },
                    editHandler: function (view, rowIndex, colIndex, icon, event, record) {
                        var grid = view.ownerCt;
                        var gridField = grid.gridField;
                        if (record.raw.range.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO') {
                            gridField.winConfig.formConfig.items = compositeCfg;
                        } else {
                            gridField.winConfig.formConfig.items = singleCfg;
                        }
                        gridField.createWin(Ext.Object.merge({
                            createOrEdit: 'edit',
                            gridField: gridField,
                            outGrid: grid,
                            record: record,
                        }, gridField.winConfig));
                    },
                    tbar: {
                        xtype: 'uxstandardtoolbar',
                        hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                        btnCreate: {
                            xtype: 'button',
                            menu: [
                                {
                                    text: '普通范围',
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt
                                        var gridField = grid.gridField;
                                        gridField.winConfig.formConfig.items = singleCfg;
                                        gridField.createWin(Ext.Object.merge({
                                            createOrEdit: 'create',
                                            gridField: gridField,
                                            outGrid: grid,
                                            readOnly: gridField.readOnly,
                                            record: null,
                                            data: null,
                                        }, gridField.winConfig));

                                    }
                                },
                                {
                                    text: '组合范围',
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerButton.ownerCt.ownerCt
                                        var gridField = grid.gridField;
                                        gridField.winConfig.formConfig.items = compositeCfg;
                                        gridField.createWin(Ext.Object.merge({
                                            createOrEdit: 'create',
                                            gridField: gridField,
                                            outGrid: grid,
                                            readOnly: gridField.readOnly,
                                            record: null,
                                            data: null,
                                        }, gridField.winConfig));
                                    }
                                },
                            ],
                            handler: null
                        }
                    },
                    columns: [
                        {
                            text: i18n.getKey('区间范围'),
                            flex: 1,
                            dataIndex: 'range',
                            xtype: 'componentcolumn',
                            renderer: function (value) {
                                if (value.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
                                    var result = controller.buildRangeStr(value);
                                    return '固定值区间范围:' + result;
                                } else if (value.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
                                    return '动态区间范围';
                                } else if (value.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
                                    return '自定义区间范围';
                                } else if (value.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.option.MultiAttributeOptionRangeDTO') {
                                    return '选项范围';
                                } else if (value.clazz == "com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO") {
                                    return '组合范围';
                                } else {
                                    return '';
                                }
                            }
                        },

                    ],
                },
                diySetValue: function (data) {
                    var me = this;
                    var arr = [];
                    data?.map(function (item) {
                        arr.push({
                            range: item
                        });
                    });
                    me.setSubmitValue(arr);
                },
                diyGetValue: function () {
                    var me = this;
                    var data = me.getSubmitValue();
                    var arr = [];
                    data.map(function (item) {
                        arr.push(item.range);
                    });
                    return arr;
                },
                winConfig: {
                    formConfig: {
                        width: 600,
                        layout: 'fit',
                    }
                }
            }
        ];
        me.callParent();
    }
})