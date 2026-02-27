/**
 * Created by nan on 2020/6/23.
 */

Ext.define("CGP.compose.jobconfig.model.JobConfigModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'number'
    }, {
        name: 'name',
        type: 'string'
    }, {
        name: 'description',
        type: 'string'
    }, {
        name: 'isMixed',
        type: 'boolean',
        defaultValue: false
    }, {
        name: 'clazz',
        type: 'string'
    }, {
        name: 'pageGroupConfig',
        type: 'object'
    }, {
        name: 'pageFilterConfig',
        type: 'object'
    }, {
        name: 'jobLaunchTrigger',
        type: 'object'
    }, {
        name: 'singleJobConfigs',
        type: 'array'
    }, {
        name: 'context',
        type: 'object'
    }, {
        name: 'jobType',
        type: 'string'
    }, {
        name: 'pages',
        type: 'array'
    },
        /*        混排范围
        默认是不分组，全部都会混排
        WITHIN_ORDER 支持按订单内
        CROSS_ORDER 跨订单范围混排
        */
        {
            name: 'mixableScope',
            type: 'string',
            useNull: true,
        },
        /**
         * 混排的key,
         * 根据上下文中特定的keys来筛选需要混排的jobs
         */
        {
            name: 'mixableKeys',
            type: 'array'
        }
    ],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
