Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.model.ComposingElementSize', {
    extend: 'Ext.data.Model',
    fields: [
        {name: 'clazz', type: 'string'},
        {name: 'key', type: 'string'},
        {name: 'composingElement', type: 'number', useNull: true},
        {name: 'width', type: 'object'},
        {name: 'height', type: 'object'}
    ]
});
