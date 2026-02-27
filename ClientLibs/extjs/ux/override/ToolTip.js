/**
 * Created by nan on 2021/6/21
 */
Ext.define('Ext.ux.override.ToolTip', {
    override: 'Ext.tip.ToolTip',
    closable: true,
    autoHide: false,
    dismissDelay: 0,//禁用自动隐藏,
    bodyStyle: {
        '-webkit-box-sizing': 'content-box'//以内容宽高，再附加padding,margin
    },
})