/**
 * @author nan
 * @date 2025/5/26
 * @description TODO
 */

Ext.define("CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.CollectionGridField", {
    extend: 'Ext.ux.form.GridFieldWithCRUD',
    alias: 'widget.collection_gridfield',
    fieldLabel: i18n.getKey('PC组合列表'),
    tipInfo: '从第一条规则开始,获取其返回的PC，组合成最终返回的pc数组,如：从第一条PMVT取下标为1,5的pc，第二条，取指定pmvt中下标为6，8,9的pc，最终会返回一个[1,5,6,8,9]这个顺序的pc列表',
    allMVTData: null,
    productConfigDesignId: null,
    pcContextStore: null,
    diySetValue: function (data) {
        var me = this;
        me.setSubmitValue(data);
    },
    diyGetValue: function (data) {
        var me = this;
        return me.getSubmitValue();
    },
    initComponent: function () {
        var me = this;
        var collectionStore = Ext.create('Ext.data.Store', {
            fields: [
                'clazz',//com.qpp.cgp.domain.product.config.view.navigation.config.v3.PageContentSelector
                'sequenceNo',//排序
                {
                    name: 'type',
                    type: 'string',
                    convert: function (value, record) {
                        if (value) {
                            return value;
                        } else {
                            if (record.get('pcIndexExpression')) {
                                return 'Diy';
                            } else {
                                return 'Single';
                            }
                        }
                    }
                },
                'mvtCode',//
                'materialPath',
                'specifiedPcIndex',//指定pc下标
                'pcIndexExpression', //表达式取出一个PC的下标
                'pcIndexExpressionDTO'
            ],
            proxy: {
                type: 'memory',
            },
            data: [],
            listeners: {
                add: function (store, models, insertIndex) {
                    var store = this;
                    models.map(function (item, index) {
                        item.set('sequenceNo', insertIndex + index);
                    });
                    console.log('xxxxxxxxxxxxxxxx');
                }
            }
        });
        var pcContextStore = me.pcContextStore;
        var allMVTData = me.allMVTData;
        var me = this;
        me.gridConfig = {
            extraBtnConfig: [{
                xtype: 'displayfield',
                hidden: false,
                value: '<font color="red" style="font-weight: bold">可拖拽调整顺序</font>'
            }],
            viewConfig: {
                enableTextSelection: true,
                plugins: {
                    ptype: 'gridviewdragdrop',
                    enableDrag: true,
                    enableDrop: true,
                },
                listeners: {
                    drop: function (dom, params, record) {
                        var me = this;
                        var data = me.store.data.items.map(function (item, index) {
                            item.raw.sequenceNo = index;
                            return item.raw;
                        });
                        me.store.proxy.data = data;
                        console.log(data);
                        me.store.load();
                        me.refresh();
                    }
                }
            },
            height: 250,
            width: '100%',
            store: collectionStore,
            columns: [
                {
                    dataIndex: 'mvtCode',
                    text: 'mvtCode',
                    width: 150,
                },

                {
                    xtype: 'atagcolumn',
                    dataIndex: 'mvtCode',
                    text: 'PC下标',
                    flex: 1,
                    getDisplayName: function (value, metaData, record) {
                        var specifiedPcIndex = record.get('specifiedPcIndex');
                        var pcIndexExpression = record.get('pcIndexExpression');
                        if (pcIndexExpression) {
                            return `<a  class="atag_display">查看</a>`;
                        } else if (!Ext.isEmpty(specifiedPcIndex)) {
                            return specifiedPcIndex;
                        }
                    },
                    clickHandler: function (value, metaData, record) {
                        var expression = record.get('pcIndexExpression');
                        JSShowExpression(expression.expression, 'PC下标数组表达式');
                    }
                },
            ],
        };
        me.formConfig = {
            layout: 'vbox',
            defaults: {
                width: 450,
                padding: '10 25 5 25',
                allowBlank: false,
            },
        };
        me.formItems = [
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.PageContentSelector'
            },
            {
                xtype: 'hiddenfield',
                name: 'sequenceNo',
                itemId: 'sequenceNo',
            },
            {
                xtype: 'location_mvt_gridcombo',
                name: 'mvtCode',
                fieldLabel: 'PMVT / SMVT / MMVT',
                displayField: 'code',
                valueField: 'code',
                editable: false,
                allowBlank: false,
                gotoConfigHandler: false,
                allMVTData: allMVTData,
                matchFieldWidth: false,
                productConfigDesignId: me.productConfigDesignId,
                diyGetValue: function () {
                    return this.getSubmitValue()[0];
                },
                /**
                 * 取不到design信息，故只能手动组数据
                 */
                setInitialValue: function () {
                    var fieldSet = this.ownerCt;
                    var win = fieldSet.ownerCt;
                    var record = win.record;
                    this.setValue({
                        code: record.raw.mvtCode,
                        materialPath: record.raw.materialPath,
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
                xtype: 'hiddenfield',
                name: 'materialPath',
                itemId: 'materialPath',
                diySetValue: function (data) {
                    this.setValue(data);
                }
            },
            {
                xtype: 'combobox',
                fieldLabel: i18n.getKey('PC指定方式'),
                editable: false,
                name: 'type',
                itemId: 'type',
                displayField: 'display',
                valueField: 'value',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display'],
                    data: [
                        {
                            value: 'Single',
                            display: '指定某一PC下标'
                        },
                        {
                            value: 'Diy',
                            display: '表达返回PC下标数组'
                        },

                    ]
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var specifiedPcIndex = field.ownerCt.getComponent('specifiedPcIndex');
                        var pcIndexExpression = field.ownerCt.getComponent('pcIndexExpression');
                        specifiedPcIndex.setVisible(newValue == 'Single');
                        specifiedPcIndex.setDisabled(newValue !== 'Single');
                        pcIndexExpression.setVisible(newValue != 'Single');
                        pcIndexExpression.setDisabled(newValue == 'Single');
                    }
                }
            },
            {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('特定PC的下标'),
                name: 'specifiedPcIndex',
                minValue: 0,
                allowDecimals: false,
                itemId: 'specifiedPcIndex',
            },
            {
                xtype: 'uxfieldset',
                name: 'pcIndexExpression',
                itemId: 'pcIndexExpression',
                flex: 1,
                hidden: true,
                disabled: true,
                minHeight: 200,
                width: 650,
                title: '<font style="font-weight: bold">PC下标数组</font>',
                extraButtons: {
                    toggleBtn: {
                        xtype: 'togglebutton',
                        text: '多',
                        hidden: true,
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
                                clazz.setValue('com.qpp.cgp.domain.product.config.view.navigation.config.v3.PCIndexRangeSelectorFilter');
                            } else {
                                displayInfo.setValue('模式：自定义');
                                clazz.setValue('com.qpp.cgp.domain.product.config.view.navigation.config.v3.ExpressionSelectorFilter');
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
                margin: '5 25',
                getErrors: function () {
                    return '该配置所有配置项必须完备';
                },
                items: [
                    {
                        xtype: 'combo',
                        name: 'clazz',
                        itemId: 'clazz',
                        fieldLabel: i18n.getKey('clazz'),
                        hidden: true,
                        allowBlank: true,
                        valueField: 'value',
                        displayField: 'display',
                        value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.ExpressionSelectorFilter',
                        store: {
                            xtype: 'store',
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.ExpressionSelectorFilter',
                                    display: '自定义'
                                },
                                {
                                    value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.PCIndexRangeSelectorFilter',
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
                                return 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.ExpressionSelectorFilter';
                            }
                        }
                    },
                    {
                        xtype: 'expression_textarea',
                        itemId: 'expressionDto',
                        name: 'expressionDto',
                        width: '100%',
                        flex: 1,
                        valueType: 'Array',//默认都是使用为条件表达式
                        margin: '0 0 25 0',
                        fieldLabel: false,
                        contentAttributeStore: pcContextStore,
                    },
                ],
                diyGetValue: function () {
                    //转换出对应的数据
                    var data = this.getComponent('expressionDto').getExpression('expression');
                    if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.ExpressionSelectorFilter') {
                    } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.PCIndexRangeSelectorFilter') {

                    }
                    return data;
                },
                diySetValue: function (data) {
                    var expressionDto = this.getComponent('expressionDto');
                    expressionDto.diySetValue({
                        clazz: 'com.qpp.cgp.domain.executecondition.InputCondition',
                        conditionType: 'custom',
                        operation: {
                            operations: [],
                            clazz: 'com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation',
                            expression: data.expression
                        }
                    });
                }
            }
        ];
        me.callParent();
    },

})
