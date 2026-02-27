/**
 * @Description:转换货币字段显示格式
 * @author nan
 * @date 2023/1/16
 */

Ext.define('Ext.ux.grid.column.CurrencyColumn', {
    extend: 'Ext.grid.column.Column',
    alias: 'widget.currencycolumn',
    currencyCodeField: 'currencyCode',//货币字段名
    aimCurrencyCode: '',//指定货币代码，如USD
    initComponent: function () {
        var me = this;
        me.renderer = function (value, metaData, record) {
            var thisColumn = metaData.column;
            var currencyCode = thisColumn.aimCurrencyCode || record.get(thisColumn.currencyCodeField);
            return Number(value).toLocaleString('zh', {
                style: 'currency',
                currency: currencyCode
            });
        };
        me.callParent();
    }
});
