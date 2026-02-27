/**
 * @Description:多选项值属性约束
 * @author nan
 * @date 2024/10/29
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.CompositeRangeTree',
    'CGP.common.range.view.SuperRangeForm'
])
Ext.define('CGP.common.range.view.MultiDiscreteValueConstraintForm', {
    extend: 'CGP.common.range.view.SuperRangeForm',
    alias: 'widget.multi_discrete_value_constraint_form',
    initComponent: function () {
        var me = this;
        var contentAttributeStore = me.contentAttributeStore;
        var skuAttribute = me.skuAttribute;
        me.items = [
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'SwitchConstraintRange'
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
                xtype: 'checkboxgroup',
                fieldLabel: '选项范围',
                vertical: true,
                itemId: 'checkbox',
                name: 'checkbox1234',
                items: [
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: ' item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'}
                ]
            },
            {
                xtype: 'checkboxgroup',
                fieldLabel: '选项范围',
                vertical: true,
                itemId: 'checkbox1',
                name: 'checkbox12345',
                items: [
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: ' item.id'},
                    {boxLabel: 'item.displayValue', name: 'value', inputValue: 'item.id'}
                ]
            }

        ];
        me.callParent();
    },
})