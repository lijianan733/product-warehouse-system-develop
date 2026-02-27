/**
 * @Description:
 * @author nan
 * @date 2022/2/11
 */
/**
 * Created by nan on 2021/11/18.
 * 为菜单补全其对滚动条事件的监听
 */
Ext.define('Ext.ux.override.MessageBox', {
    override: 'Ext.window.MessageBox',
    layout: {
        type: 'hbox',
        align: 'stretch'
    },
})