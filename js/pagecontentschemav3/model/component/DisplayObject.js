/**
 * @Description:
 * @author nan
 * @date 2023/6/28
 */
Ext.define('CGP.pagecontentschemav3.model.component.DisplayObject', {
    extend: 'Ext.data.Model',
    idProperty: 'clazz',
    fields: [
        {
            "name": "_id",
            "type": "number",
            "useNull": true
        },
        {
            "name": "x",

            "useNull": true
        },
        {
            "name": "y",

            "useNull": true
        },
        {
            "name": "zIndex",

            "useNull": true
        },
        {
            "name": "clazz",

            "useNull": true
        },
        {
            "name": "clipPath",

            "useNull": true
        },
        {
            "name": "description",

            "useNull": true
        },
        {
            "name": "width",

            "useNull": true
        },
        {
            "name": "height",

            "useNull": true
        },
        {
            "name": "readOnly",
            "useNull": true
        },
        {
            "name": "scale",
            "useNull": true
        },
        {
            "name": "tags",
            "useNull": true
        },
        {
            "name": "transform",

            "useNull": true
        },
        {
            "name": "visible",

            "useNull": true
        }
    ]
});