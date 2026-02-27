/**
 * Created by admin on 2020/7/9.
 */
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.PlaceHolderConfig', {
    extend: 'Ext.data.Model',
    fields: [
        {name: '_id', type: "string"},
        {name: 'clazz', type: 'string', defaultValue: 'com.qpp.impression.domain.sheet.PlaceHolderConfig'},
        {name: 'sortOrder', type: 'int'},
        {name: 'contentTypeId', type: 'string'},
        {name: 'contentName', type: 'string'},
        {name: 'contentSortOrder', type: 'int'},
        {name: 'x', type: 'float'},
        {name: 'y', type: 'float'},
        {name: 'width', type: 'float'},
        {name: 'height', type: 'float'},
        {name: 'rotate', type: 'float'},
        {name: 'positionInitialized', type: 'boolean'},
        {name: 'isSignature', type: 'boolean'},
        {name: 'uniqueId', type: 'string'},
        {name: 'tryRotate', type: 'string',defaultValue:'NONE'},
        {
            name: 'isOverridePage', type: 'boolean'
        },{
            name: 'isCutPage', type: 'boolean'
        }
    ]
});
