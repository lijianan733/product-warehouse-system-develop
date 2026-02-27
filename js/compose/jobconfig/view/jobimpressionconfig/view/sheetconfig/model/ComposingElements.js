/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElements', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {name: '_id', type: 'number'},
        {name: 'clazz', type: 'string'},
        {name: 'name', type: 'string'},
        {name: 'displayName', type: 'string', convert: function (value, record) {
            var value = record.get('_id') + "<" + record.get('name') + '>'
        }},
        {name: 'format', type: 'string'},
        {name: 'elementType', type: 'string', convert: function (value, record) {
            return record.get('clazz')=='com.qpp.page.page.config.UnifiedPageConfig'?"PAGE":"SIGNATURE";
        }}
//        {name: 'pagePCGenerateConfig', type: 'object'}
    ],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/pageConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
