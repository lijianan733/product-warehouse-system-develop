/**
 * @Description: 抛出model里的错误信息
 * @author nan
 * @date 2025/6/25
 */
Ext.define('Ext.ux.override.Field', {
    override: 'Ext.data.Field',
    handleConvertError: function (fn, me) {
        return function (value, record) {
            var args = arguments;
            try {
                return fn.apply(me, args); // 使用 apply 传递原始参数
            } catch (e) {
                console.log(`model:${record?.modelName};字段 ${me.name} 的 convert 函数内报错了: ${e.message}`);
                return null; // 或者返回一个默认值
            }
        };
    },

    constructor: function (config) {
        var me = this,
            types = Ext.data.Types,
            st;

        if (Ext.isString(config)) {
            config = {name: config};
        }
        Ext.apply(me, config);

        st = me.sortType;

        if (me.type) {
            if (Ext.isString(me.type)) {
                me.type = types[me.type.toUpperCase()] || types.AUTO;
            }
        } else {
            me.type = types.AUTO;
        }
        if (Ext.isString(st)) {
            me.sortType = Ext.data.SortTypes[st];
        } else if (Ext.isEmpty(st)) {
            me.sortType = me.type.sortType;
        }
        if (!config.hasOwnProperty('convert')) {
            me.convert = me.type.convert;
        } else if (!me.convert && me.type.convert && !config.hasOwnProperty('defaultValue')) {
            me.defaultValue = me.type.convert(me.defaultValue);
        }

        //对自定义的convert方法进行处理，输出错误信息
        if (config.convert) {
            me.hasCustomConvert = true;
            me.convert = me.handleConvertError(me.convert, me);
        }
    },
});