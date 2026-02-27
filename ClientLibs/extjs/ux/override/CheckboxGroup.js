/**
 * Created by nan on 2019/9/24.
 * 重写BaseField,为所有的field添加提示文本
 */
Ext.define('Ext.ux.override.CheckboxGroup', {
    override: 'Ext.form.CheckboxGroup',
    /**
     *遍历提交的数据来设置哪些item已选
     * @param data 一个由选择了的item值组成的字符串
     */
    diySetValue: function (data) {
        var me = this;
        var items = this.items.items;
        var result = {};
        var valueArr = [];
        if (data) {
            if (Ext.isArray(data)) {
                valueArr = data;
            } else {
                valueArr = data.split(',');
            }
        }
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            for (var j = 0; j < valueArr.length; j++) {
                if (item.inputValue == valueArr[j]) {
                    result[item.name] = [valueArr[j]];
                    continue;
                }
            }
        }
        me.setValue(result);
    }

});
