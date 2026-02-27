/**
 * @Description:release产品的历史记录
 * @author nan
 * @date 2025/1/14
 */
Ext.define("CGP.product.view.managereleaseproduct.model.ReleaseHistoryModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'string'
    }, {
        name: 'versionProductAttribute',
        type: 'object'
    }, {
        name: 'view',
        type: 'object'
    }, {
        name: 'design',
        type: 'object'
    }, {
        name: 'bom',
        type: 'object',
    }, {
        name: 'imposition',
        type: 'object',
    }, {
        name: 'compatibleVersions',
        type: 'object',
    }, {
        name: 'comment',
        type: 'string'
    }, {
        name: 'mapping',
        type: 'object'
    }, {
        name: 'mockup',
        type: 'object'
    }, {
        name: 'operatorEmail',
        type: 'string'
    },
        {
            name: 'operatorDate',
            type: 'number'
        }, {
            name: 'version',
            type: 'string'
        },
        {
            name: 'relationProduct',
            type: 'object'
        },
        {
            name: 'version',
            type: 'string'
        }

    ],
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/productReleaseHistories',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
