Ext.define('CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.MonitorPointConfigModel', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: '_id',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
        },
        {
            name: 'mmId',
            type: 'string'
        },
        //生产监控点，去除决策树相关节点
        {
            name: 'produceMonitorPoints',
            type: 'array',
            defaultValue: []
        },
        //电商反馈点，去除决策树相关节点
        {
            name: 'ecommerceMonitorPoints',
            type: 'array',
            defaultValue: [],
            convert: function (value, record) {
                //为以前没有materialFullPath字段的旧数据补上数据
                var newData = value.map(function (item) {
                    if (Ext.isEmpty(item.materialFullPath)) {
                        item.materialFullPath = item.materialPath;
                    }
                    return item;
                });
                return newData;
            }
        },
        //生产监控点全路径
        {
            name: 'produceMonitorFullPathPoints',
            type: 'array',
            defaultValue: [],
            convert: function (value, record) {
                //productMonitorPoints有数据,但productMonitorFullPathPoints没数据时，用productMonitorPoints的数据初始化
                if (record.get('produceMonitorPoints').length > 0 && value.length == 0) {
                    return Ext.clone(record.get('produceMonitorPoints'));
                } else {
                    return value;
                }
            }
        },
    ],
    proxy: {
        type: 'uxrest',
        url: mBomApiPath + 'api/eds/mmMonitorPointConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
