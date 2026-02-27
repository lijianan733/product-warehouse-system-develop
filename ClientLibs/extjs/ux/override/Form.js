/**
 * Created by nan on 2020/10/15

 */
Ext.define('Ext.ux.override.Form', {
    override: 'Ext.form.Panel',
    /**
     * 目前，numberfield获取值的时候，没值，返回0，
     * textfield获取值，没值，返回“”。
     * 现在，需要把这些空数据清除，
     * 需定义一属性。用于标识是否允许使用null值或者‘’
     * @returns {{}}
     */
    getValueWithoutNullValue: function () {
        var me = this;
        var resultSet = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var field = me.items.items[i];
            if (field.disabled == true) {
                continue;
            }
            var val;
            if (field.diyGetValue) {
                resultSet[field.getName()] = field.diyGetValue();
            } else {
                if (field.xtype == 'gridcombo') {
                    val = field.getArrayValue();
                } else if (field.xtype == 'gridfield' || field.xtype == 'gridfieldwithcrud') {
                    if (field.isDisabled() == true) {
                        val = [];
                    } else {
                        val = field.getSubmitValue();
                    }
                } else if (field.xtype == 'singlegridcombo') {
                    val = field.getSingleValue();
                } else if (field.xtype == 'symbol') {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'emailsfield') {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'gridfieldselect') {
                    val = field.getSubmitValue();
                } else if (field.xtype == "backgroundfacegrid") {
                    val = field.getSubmitValue();
                } else if (field.xtype == 'radiogroup') {
                    val = field.getValue()[field.getName()];
                } else if (field.xtype == 'uxfieldcontainer') {
                    val = field.getValue();
                } else {
                    val = field.getValue();
                }
                resultSet[field.getName()] = val;
            }
            var name = field.getName();
            if (field.useNull == true) {//是否允许使用空值


            } else {
                if (resultSet[name] === '' || resultSet[name] === null) {
                    delete resultSet[name];
                }
            }
        }

        //
        return resultSet;
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
        //添加滚动条控制
        JSScrollBarControl(me);
    }
})