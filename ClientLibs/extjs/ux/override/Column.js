/**
 * Created by nan on 2018/12/6.
 * 为所有的column统一添加列中数据居中
 */
Ext.define('Ext.ux.override.Column', {
    override: 'Ext.grid.column.Column',
    tdCls: 'vertical-middle'
});
