/**
 * @Description:转换时间格式
 * @author xiu
 * @date 2025/5/28
 */

Ext.define('Ext.ux.grid.column.DiyDateColumn', {
    extend: 'Ext.grid.column.Column',
    alias: 'widget.diy_date_column',
    //返回的时间格式
    dateTypeField: 'formatDateTime', //beijingTime / timestamp / formatDateTime
    // 获取时间格式
    getTimestampFromDateString: function (date, resultType) {
        var timestampValue = new Date(Number(date)).getTime(),
            // 根据想要的结果类型返回结果时间
            dateGather = {
                // 转换为东八区时间
                beijingTime: function () {
                    const startDate = new Date(timestampValue);
                    startDate.setHours(startDate.getHours() + 8);
                    return startDate.toISOString().split('.')[0] + '+08:00';
                },
                // 转为时间戳
                timestamp: function () {
                    return timestampValue;
                },
                // 转为显示时间
                formatDateTime: function () {
                    return Ext.Date.format(new Date(timestampValue), 'Y-m-d H:i:s');
                },
            }

        return date ? dateGather[resultType]() : '';
    },
    initComponent: function () {
        var me = this;
        me.renderer = function (value, metaData, record) {
            metaData.style = "color: gray";
            return me.getTimestampFromDateString(value, me.dateTypeField)
        };
        me.callParent();
    }
});
