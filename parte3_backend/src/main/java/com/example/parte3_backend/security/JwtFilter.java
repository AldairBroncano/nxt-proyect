package com.example.parte3_backend.security;

import jakarta.servlet.*;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.List;

@Component
public class JwtFilter extends GenericFilter {

    @Autowired private JwtUtil jwtUtil;

    @Override
    public void doFilter(ServletRequest req, ServletResponse res, FilterChain chain ) throws IOException, ServletException{

        HttpServletRequest request = (HttpServletRequest) req;
        String auth = request.getHeader("Authorization");
        if(auth != null && auth.startsWith("Bearer")){
            String token = auth.substring(7);

            if(jwtUtil.validata(token)){


                String username = jwtUtil.getUsername(token);

                // Autenticación manual
                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                username,
                                null,
                                List.of(new SimpleGrantedAuthority("USER"))
                        );

                SecurityContextHolder.getContext().setAuthentication(authToken);



            }else{
                ((HttpServletResponse)res).sendError(HttpServletResponse.SC_UNAUTHORIZED, "Token inválido");
                 return;
            }
        }else{

        }

      chain.doFilter(req, res);
    }



}
