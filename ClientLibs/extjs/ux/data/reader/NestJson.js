//字体加载的树结构，返回的数据形式为{data:{...},success:true} 修改了读取根节点的方法
Ext.define('Ext.ux.data.reader.NestJson', {
    extend: 'Ext.data.reader.Json',
    alias: 'reader.nestjson',
    getResponseData: function(response) {
        var data, error;

        try {
            data = Ext.decode(response.responseText).data;
            return this.readRecords(data);
        } catch (ex) {
            error = new Ext.data.ResultSet({
                total  : 0,
                count  : 0,
                records: [],
                success: false,
                message: ex.message
            });

            this.fireEvent('exception', this, response, error);

            Ext.Logger.warn('Unable to parse the JSON returned by the server');

            return error;
        }
    }
});