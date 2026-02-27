/**
 * @Description:多连续值属性约束
 * @author nan
 * @date 2024/10/29
 *
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.SuperRangeForm'
])
Ext.define('CGP.common.range.view.MultiContinueValueConstraintRangeForm', {
    extend: 'CGP.common.range.view.SuperRangeForm',
    alias: 'widget.multi_continue_value_constraint_range_form',
    initComponent: function () {
        var me = this;
        /*
                var a = {
                    executeCondition: null,
                    isInclude: null,
                    group: null,
                    order: null,
                    customFunctionCode: null,
                    function: {
                        parent: '',
                        type: '',
                        function: '',
                        range: {},
                    }
                };
        */
        var contentAttributeStore = me.contentAttributeStore;
        var skuAttribute = me.skuAttribute;
        me.items = [
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'MultiContinousConstraintRange'
            },
            {
                xtype: 'checkbox',
                fieldLabel: '是否取反',
                name: 'isInclude',
                itemId: 'isInclude',
                width: 450,
                tipInfo: '勾选代表使用当前区间范围外的数据,不勾选表示当前区间范围内数据',
                diyGetValue: function () {
                    return !this.getValue();
                },
                diySetValue: function (data) {
                    if (Ext.isEmpty(data)) {
                        this.setValue(false);
                    } else {
                        this.setValue(!data);
                    }
                }
            },
            {
                xtype: 'conditionfieldv3',
                name: 'executeCondition',
                itemId: 'executeCondition',
                fieldLabel: '条件',
                width: 450,
                allowBlank: true,
                contentAttributeStore: contentAttributeStore
            },
            {
                xtype: 'textarea',
                name: 'description',
                itemId: 'description',
                fieldLabel: '描述'
            },
            {
                xtype: 'radiogroup',
                fieldLabel: '类型',
                name: 'type',
                itemId: 'type',
                columns: 3,
                defaults: {
                    width: 100,
                },
                items: [
                    {boxLabel: '自定义范围', name: 'value', inputValue: 'function', checked: true,},
                    {boxLabel: '内置函数', name: 'value', inputValue: 'customFunctionCode', width: 120,}
                ],
                diyGetValue: function () {
                    var obj = this.getValue();
                    return obj.value;
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var single = field.ownerCt.getComponent('function');
                        var innerFunction = field.ownerCt.getComponent('customFunctionCode');
                        var arr = [single, innerFunction];
                        arr.map(function (item) {
                            item.setDisabled(!(newValue?.value == item.itemId));
                            item.setVisible(newValue?.value == item.itemId);
                        });
                    }
                }
            },
            {
                xtype: 'composite_range_tree',
                name: 'function',
                itemId: 'function',
                contentAttributeStore: contentAttributeStore,
                skuAttribute: skuAttribute,
            },
            {
                xtype: 'inner_function_gridcombo',
                fieldLabel: '内置程序',
                hidden: true,
                disabled: true,
                itemId: 'customFunctionCode',
                name: 'customFunctionCode',
                skuAttribute: skuAttribute,
                contentAttributeStore: contentAttributeStore
            },
        ];
        me.callParent();
    }
})