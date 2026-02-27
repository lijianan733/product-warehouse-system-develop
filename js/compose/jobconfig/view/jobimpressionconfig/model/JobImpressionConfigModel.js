/**
 * Created by nan on 2020/6/23.
 */

Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.model.JobImpressionConfigModel", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    fields: [{
        name: '_id',
        type: 'number'
    }, {//多少个大版，一个或多个，至于是哪个，那几个，就是由impressionSelectExpression来选择
        name: 'selectionMode',
        type: 'string',
        useNull: true,
    }, {//大版的模板数组
        name: 'impressions',
        type: 'array'
    }, {//指定哪个，哪几个大版模板 ,selectConfig优先级较高,覆盖当前配置
        name: 'impressionSelectExpression',
        type: 'object',
        useNull: true,
        convert: function (value, record) {
            var selectConfig = record.get('selectConfig');
            if (selectConfig?.selectExpression?.expression) {
                return selectConfig?.selectExpression?.expression
            } else {
                return value;
            }
        }
    }, {
        name: 'clazz',
        type: 'string'
    }, {//输出的大版格式
        name: 'targetFormat',
        type: 'string',
        convert: function (value) {
            if (value) {
                return value.toLocaleUpperCase();
            }
        }
    }, {
        name: 'name',
        type: 'string'
    }, {
        name: 'jobConfigId',
        type: 'string'
    }, {
        name: 'selectConfig',
        type: 'object',
    },
        //sheet合页类型,值有两个SHEET_TOTAL 和 DEFAULT;旧数据没有这个字段就显示DEFAULT
        {
            name: 'sheetCountType',
            type: 'string',
            convert: function (value, record) {
                if (value) {
                    return value;
                } else {
                    return 'DEFAULT';
                }
            }
        }],
    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobImpressionConfigs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});
