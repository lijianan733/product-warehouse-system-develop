/**
 * Created by nan on 2020/3/26.
 */
Ext.define('Ext.ux.override.RadioGroup', {
    override: 'Ext.form.RadioGroup',
    defaultType: 'radiofield',

    /**
     *遍历提交的数据来设置哪些item已选
     * @param data 一个由选择了的item值组成的字符串
     */
    diySetValue: function (data) {
        var me = this;
        console.log(data)
        var items = this.items.items;
        var name = items[0].name;
        var result = {};
        result[name] = data;
        me.setValue(result);
    },
    //处理同一个form中,多个radioGroup的时候，change事件错误
    initComponent: function () {
        var me = this;
        me.defaults = Ext.Object.merge({
            formId: JSGetUUID()//作为查询的依据
        }, me.defaults);
        me.callParent();
    }
});
