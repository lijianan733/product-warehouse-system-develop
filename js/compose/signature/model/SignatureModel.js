/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.signature.model.SignatureModel', {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [
        {name: 'contentSortOrderType', type: 'string'},
        {name: 'fillStrategy', type: 'string'},
        {name: 'emptyPlaceHolderFillStrategy', type: 'string'},
        {name: 'name', type: 'string'},
        {name: 'clazz', type: 'string', defaultValue: 'com.qpp.impression.domain.signature.SignatureTypeConfig'},
        {name: 'templateLayoutConfig', type: 'object'},
        {name: '_id', type: 'number'},
        {name: 'supportToMix', type: 'boolean', useNull: true},
        {name: 'reserveDescriptionPagePlace', type: 'boolean', useNull: true,},
        {name: 'loopFillStrategyConfig', type: 'object'}
    ],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/signatureTypeConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
