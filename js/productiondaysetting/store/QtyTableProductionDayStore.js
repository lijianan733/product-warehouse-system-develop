/**
 * @Description:
 * @author nan
 * @date 2022/10/25
 */
Ext.define('CGP.productiondaysetting.store.QtyTableProductionDayStore', {
    extend: 'Ext.data.Store',
    fields: [
        {
            name: 'index',
            type: 'number'
        },
        {
            name: 'from',
            type: 'number'
        },
        {
            name: 'to',
            type: 'number'
        },
        {
            name: 'minDay',
            type: 'number'
        },
        {
            name: 'maxDay',
            type: 'number'
        },
        {
            name: 'datescope',
            type: 'object',
            convert: function (value, record) {
                var result = [];
                var minDay = record.get('minDay');
                var maxDay = record.get('maxDay');
                result.push(
                    {
                        title: i18n.getKey('范围'),
                        value: minDay + ' ~~ ' + maxDay
                    },
                );
                return JSCreateHTMLTable(result);
            }
        },
        {
            name: 'countscope',
            type: 'object',
            convert: function (value, record) {
                var result = [];
                var to = record.get('to');
                var from = record.get('from');
                result.push(
                    {
                        title: i18n.getKey('范围'),
                        value: from + ' ~~ ' + to
                    },
                );
                return JSCreateHTMLTable(result);
            }
        }
    ],
    remoteSort: true,
    sorters: [{
        property: 'from',
        direction: 'ASC'
    }],
})