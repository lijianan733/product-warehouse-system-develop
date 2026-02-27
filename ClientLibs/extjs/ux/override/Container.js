/**
 * Created by xiu on 2024/4/7.
 * 为所有的container统一添加自动滚动
 */
Ext.define('Ext.ux.override.Container', {
    override: 'Ext.container.Container',
    autoScroll: true
});
