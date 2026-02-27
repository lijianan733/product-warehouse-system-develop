/**
 * @Description:分为选项和数值
 * @author nan
 * @date 2024/10/23
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.SimpleOptionRangeFieldSet',
    'CGP.common.range.view.SimpleContinusRangeFieldSet'
])
Ext.define('CGP.common.range.view.SimpleRangeFieldContainer', {
    alias: 'widget.simple_range_fieldcontainer',
    extend: 'Ext.ux.form.field.UxFieldContainer',
    skuAttribute: null,
    contentAttributeStore: null,
    defaults: {},
    layout: 'fit',
    hideIsInclude: true,
    diyGetValue: function () {
        var me = this;
        return Ext.Object.merge({
            clazz: '',
            parent: null,
            isInclude: null,
        }, me.getValue().range);
    },
    diySetValue: function (data) {
        var me = this;
        var range_number = me.getComponent('range_number');
        var range_option = me.getComponent('range_option');
        if (me.skuAttribute.attribute.selectType != 'NON') {//选项型
            range_option.diySetValue(data);
        } else {
            range_number.diySetValue(data);
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'checkbox',
                fieldLabel: '是否取反',
                name: 'isInclude',
                itemId: 'isInclude',
                width: 450,
                allowBlank: true,
                hidden: me.hideIsInclude,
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
                xtype: 'simple_continus_range_fieldset',
                itemId: 'range_number',
                name: 'range',
                hidden: me.skuAttribute.attribute.selectType != 'NON',
                disabled: me.skuAttribute.attribute.selectType != 'NON',
                skuAttribute: me.skuAttribute,
                title: '范围(数值)',
                contentAttributeStore: me.contentAttributeStore
            },
            {
                xtype: 'simple_option_range_fieldset',
                itemId: 'range_option',
                name: 'range',
                hidden: me.skuAttribute.attribute.selectType == 'NON',
                disabled: me.skuAttribute.attribute.selectType == 'NON',
                skuAttribute: me.skuAttribute,
                title: '简单范围(选项)',
                contentAttributeStore: me.contentAttributeStore
            },
        ];
        me.callParent();
    }
})