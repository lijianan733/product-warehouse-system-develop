Ext.define('Ext.ux.form.field.DateRange', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.daterange',
    labelWidth: 100,
    defaults: {
        style: 'margin:0'
    },
    valueType: 'formatDateTime',
    getTimestampFromDateString: function (params, resultType) {
        var {date, type} = params,
            controller = this,
            // 根据传入的时间类型选择不同的方法转换为最易处理的时间戳
            typeGather = {
                beijingTime: new Date(date).getTime(),
                timestamp: date,
                formatDateTime: new Date(date).getTime()
            },
            timestampValue = typeGather[type],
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
                    return Ext.Date.format(new Date(timestampValue), 'Y-m-d G:i:s');
                },
            },
            result = date;

        if (resultType && date) {
            result = dateGather[resultType]()
        }

        return result;
    },
    initComponent: function () {
        var me = this,
            totalWidth = me.width - me.labelWidth - me.labelPad,
            labelWidth = 20;

        me.layout = {
            type: 'table',
            columns: 2,
            tdAttrs: {
                style: 'margin:0'
            }
        };

        me.items = [
            {
                xtype: 'datefield',
                name: me.name + '@from',
                itemId: 'start',
                width: (totalWidth - labelWidth) / 2,
                change: me.change,
                format: system.config.dateFormat,
                diyGetValue: function () {
                    var _me = this,
                        value = _me.getValue();

                    return me.getTimestampFromDateString({
                        date: value,
                        type: 'formatDateTime'
                    }, me.valueType);
                }
            },
            {
                xtype: 'datefield',
                name: me.name + '@to',
                itemId: 'end',
                fieldLabel: i18n.getKey('至'),
                change: me.change,
                width: (totalWidth - labelWidth) / 2 + labelWidth,
                labelWidth: labelWidth,
                labelPad: 0,
                margin: '0 0 5 5',
                format: system.config.dateFormat,
                diyGetValue: function () {
                    var _me = this,
                        value = _me.getValue();

                    return me.getTimestampFromDateString({
                        date: value,
                        type: 'formatDateTime'
                    }, me.valueType);
                }
            },
        ];

        me.callParent(arguments);
    }
})

